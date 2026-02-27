export type ImageStatus = 'loading' | 'valid' | 'broken' | 'timeout'

export type CardStatus = 'all_valid' | 'any_valid' | 'all_broken' | 'some_broken' | 'no_images'

export interface ImageCandidate {
  url: string
  path: string
  status: ImageStatus
}

export interface JsonItem {
  id: string
  index: number
  originalData: Record<string, unknown>
  title: string
  imageCandidates: ImageCandidate[]
  totalImages: number
  validCount: number
  brokenCount: number
  loadingCount: number
  status: CardStatus
  selected: boolean
}

export type TabType = 'all' | 'all_valid' | 'any_valid' | 'some_broken' | 'all_broken' | 'no_images' | 'selected'

export interface Metrics {
  total: number
  noImages: number
  anyValid: number
  allValid: number
  anyBroken: number
  selected: number
}
