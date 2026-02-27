import { create } from 'zustand'
import { JsonItem, TabType, Metrics, ImageCandidate, ImageStatus, CardStatus } from '@/types'
import { 
  findAllStrings, 
  isLikelyImageUrl, 
  validateImage, 
  ConcurrencyLimiter,
  findArrayInJson,
  extractTitle,
  generateItemId
} from '@/lib/utils'
import { format } from 'date-fns'

interface StoreState {
  items: JsonItem[]
  currentTab: TabType
  isLoading: boolean
  validationProgress: { current: number; total: number }
  error: string | null
  jsonPath: string | null
  originalFileName: string | null
  
  setItems: (items: JsonItem[]) => void
  setCurrentTab: (tab: TabType) => void
  toggleItemSelection: (id: string) => void
  selectAll: () => void
  deselectAll: () => void
  selectByStatus: (status: CardStatus | 'any_valid') => void
  selectVisible: (ids: string[]) => void
  invertSelection: () => void
  updateItemImageStatus: (itemId: string, url: string, status: ImageStatus) => void
  processJsonFile: (file: File) => Promise<void>
  rescanImages: () => void
  exportSelected: () => void
  reset: () => void
  getMetrics: () => Metrics
  getFilteredItems: () => JsonItem[]
}

const limiter = new ConcurrencyLimiter(8)

export const useStore = create<StoreState>((set, get) => ({
  items: [],
  currentTab: 'all',
  isLoading: false,
  validationProgress: { current: 0, total: 0 },
  error: null,
  jsonPath: null,
  originalFileName: null,

  setItems: (items) => set({ items }),
  
  setCurrentTab: (tab) => set({ currentTab: tab }),
  
  toggleItemSelection: (id) => set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ),
  })),
  
  selectAll: () => set((state) => ({
    items: state.items.map((item) => ({ ...item, selected: true })),
  })),
  
  deselectAll: () => set((state) => ({
    items: state.items.map((item) => ({ ...item, selected: false })),
  })),
  
  selectByStatus: (status) => set((state) => ({
    items: state.items.map((item) => ({
      ...item,
      selected: status === 'any_valid' 
        ? item.validCount > 0 
        : item.status === status,
    })),
  })),
  
  selectVisible: (ids) => set((state) => ({
    items: state.items.map((item) => ({
      ...item,
      selected: ids.includes(item.id) ? true : item.selected,
    })),
  })),
  
  invertSelection: () => set((state) => ({
    items: state.items.map((item) => ({ ...item, selected: !item.selected })),
  })),
  
  updateItemImageStatus: (itemId, url, status) => set((state) => {
    const items = state.items.map((item) => {
      if (item.id !== itemId) return item
      
      const imageCandidates = item.imageCandidates.map((img) =>
        img.url === url ? { ...img, status } : img
      )
      
      const validCount = imageCandidates.filter((i) => i.status === 'valid').length
      const brokenCount = imageCandidates.filter((i) => i.status === 'broken').length
      const loadingCount = imageCandidates.filter((i) => i.status === 'loading' || i.status === 'timeout').length
      const totalImages = imageCandidates.length
      
      let cardStatus: CardStatus = 'no_images'
      if (totalImages > 0) {
        if (validCount === totalImages) cardStatus = 'all_valid'
        else if (brokenCount === totalImages) cardStatus = 'all_broken'
        else if (validCount > 0 && brokenCount > 0) cardStatus = 'some_broken'
        else if (validCount > 0) cardStatus = 'any_valid'
        else cardStatus = 'all_broken'
      }
      
      return {
        ...item,
        imageCandidates,
        validCount,
        brokenCount,
        loadingCount,
        totalImages,
        status: cardStatus,
      }
    })
    
    return { items }
  }),
  
  processJsonFile: async (file) => {
    set({ isLoading: true, error: null, items: [] })
    
    try {
      const text = await file.text()
      const json = JSON.parse(text)
      
      const arrayResult = findArrayInJson(json)
      if (!arrayResult) {
        set({ error: 'No array found in JSON file', isLoading: false })
        return
      }
      
      const { array, path } = arrayResult
      const items: JsonItem[] = array.map((obj, index) => {
        const originalData = obj as Record<string, unknown>
        const strings = findAllStrings(obj)
        const imageUrls = strings
          .filter((s) => isLikelyImageUrl(s.value))
          .map((s) => ({
            url: s.value,
            path: s.path,
            status: 'loading' as ImageStatus,
          }))
        
        return {
          id: generateItemId(index),
          index,
          originalData,
          title: extractTitle(originalData, index),
          imageCandidates: imageUrls,
          totalImages: imageUrls.length,
          validCount: 0,
          brokenCount: 0,
          loadingCount: imageUrls.length,
          status: 'no_images' as CardStatus,
          selected: false,
        }
      })
      
      set({ 
        items, 
        jsonPath: path, 
        originalFileName: file.name,
        isLoading: false,
        validationProgress: { current: 0, total: 0 },
      })
      
      const urlCache = new Map<string, ImageStatus>()
      let completed = 0
      const totalUrls = items.reduce((sum, item) => sum + item.imageCandidates.length, 0)
      
      set({ validationProgress: { current: 0, total: totalUrls } })
      
      const validatePromises: Promise<void>[] = []
      
      items.forEach((item) => {
        item.imageCandidates.forEach((img) => {
          const promise = limiter.run(async () => {
            let status: ImageStatus
            
            if (urlCache.has(img.url)) {
              status = urlCache.get(img.url)!
            } else {
              status = await validateImage(img.url)
              urlCache.set(img.url, status)
            }
            
            get().updateItemImageStatus(item.id, img.url, status)
            completed++
            set({ validationProgress: { current: completed, total: totalUrls } })
          })
          
          validatePromises.push(promise)
        })
      })
      
      await Promise.all(validatePromises)
      
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to process JSON file'
      set({ error: message, isLoading: false })
    }
  },
  
  rescanImages: () => {
    const { items } = get()
    const urlCache = new Map<string, ImageStatus>()
    let completed = 0
    const totalUrls = items.reduce((sum, item) => sum + item.imageCandidates.length, 0)
    
    set({ 
      isLoading: true, 
      validationProgress: { current: 0, total: totalUrls } 
    })
    
    items.forEach((item) => {
      item.imageCandidates.forEach((img) => {
        img.status = 'loading'
      })
    })
    
    set({ items: [...items] })
    
    const validatePromises: Promise<void>[] = []
    
    items.forEach((item) => {
      item.imageCandidates.forEach((img) => {
        const promise = limiter.run(async () => {
          const status = await validateImage(img.url)
          get().updateItemImageStatus(item.id, img.url, status)
          completed++
          set({ validationProgress: { current: completed, total: totalUrls } })
        })
        
        validatePromises.push(promise)
      })
    })
    
    Promise.all(validatePromises).then(() => {
      set({ isLoading: false })
    })
  },
  
  exportSelected: () => {
    const { items, originalFileName } = get()
    const selectedItems = items.filter((item) => item.selected)
    
    if (selectedItems.length === 0) return
    
    const exportData = selectedItems.map((item) => item.originalData)
    const json = JSON.stringify(exportData, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    const date = format(new Date(), 'yyyyMMdd')
    const fileName = `json-image-cleaner-${date}.json`
    
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },
  
  reset: () => set({
    items: [],
    currentTab: 'all',
    isLoading: false,
    validationProgress: { current: 0, total: 0 },
    error: null,
    jsonPath: null,
    originalFileName: null,
  }),
  
  getMetrics: () => {
    const { items } = get()
    return {
      total: items.length,
      noImages: items.filter((i) => i.status === 'no_images').length,
      anyValid: items.filter((i) => i.validCount > 0).length,
      allValid: items.filter((i) => i.status === 'all_valid').length,
      anyBroken: items.filter((i) => i.brokenCount > 0).length,
      selected: items.filter((i) => i.selected).length,
    }
  },
  
  getFilteredItems: () => {
    const { items, currentTab } = get()
    
    switch (currentTab) {
      case 'all':
        return items
      case 'all_valid':
        return items.filter((i) => i.status === 'all_valid')
      case 'any_valid':
        return items.filter((i) => i.validCount > 0)
      case 'some_broken':
        return items.filter((i) => i.status === 'some_broken' || i.status === 'all_broken')
      case 'all_broken':
        return items.filter((i) => i.status === 'all_broken')
      case 'no_images':
        return items.filter((i) => i.status === 'no_images')
      case 'selected':
        return items.filter((i) => i.selected)
      default:
        return items
    }
  },
}))
