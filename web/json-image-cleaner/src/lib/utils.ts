export function findAllStrings(obj: unknown, path = ''): Array<{ value: string; path: string }> {
  const results: Array<{ value: string; path: string }> = []

  if (typeof obj === 'string') {
    results.push({ value: obj, path: path || 'root' })
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const newPath = path ? `${path}[${index}]` : `[${index}]`
      results.push(...findAllStrings(item, newPath))
    })
  } else if (obj !== null && typeof obj === 'object') {
    Object.entries(obj as Record<string, unknown>).forEach(([key, value]) => {
      const newPath = path ? `${path}.${key}` : key
      results.push(...findAllStrings(value, newPath))
    })
  }

  return results
}

export function isLikelyImageUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false
  
  const hasHttp = /^https?:\/\//i.test(url)
  if (!hasHttp) return false

  const hasImageExt = /\.(jpe?g|png|gif|webp|avif|bmp)(\?.*)?$/i.test(url)
  
  return hasImageExt || url.length < 200
}

export async function validateImage(url: string, timeoutMs = 8000): Promise<'valid' | 'broken'> {
  return new Promise((resolve) => {
    const img = new Image()
    let done = false

    const timer = setTimeout(() => {
      if (!done) {
        done = true
        resolve('broken')
      }
    }, timeoutMs)

    img.onload = () => {
      if (!done) {
        done = true
        clearTimeout(timer)
        resolve('valid')
      }
    }

    img.onerror = () => {
      if (!done) {
        done = true
        clearTimeout(timer)
        resolve('broken')
      }
    }

    img.src = url
  })
}

export class ConcurrencyLimiter {
  private queue: Array<() => Promise<void>> = []
  private active = 0

  constructor(private limit: number) {}

  async run<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      const execute = async () => {
        this.active++
        try {
          const result = await fn()
          resolve(result)
        } catch (error) {
          reject(error)
        } finally {
          this.active--
          this.next()
        }
      }

      if (this.active < this.limit) {
        execute()
      } else {
        this.queue.push(execute)
      }
    })
  }

  private next() {
    if (this.queue.length > 0 && this.active < this.limit) {
      const next = this.queue.shift()
      if (next) next()
    }
  }
}

export function findArrayInJson(data: unknown): { array: unknown[]; path: string } | null {
  if (Array.isArray(data)) {
    return { array: data, path: 'root' }
  }

  if (data !== null && typeof data === 'object') {
    const entries = Object.entries(data as Record<string, unknown>)
    
    for (const [key, value] of entries) {
      if (Array.isArray(value) && value.length > 0) {
        return { array: value, path: key }
      }
    }

    for (const [key, value] of entries) {
      if (value !== null && typeof value === 'object') {
        const result = findArrayInJson(value)
        if (result) {
          return { array: result.array, path: `${key}.${result.path}` }
        }
      }
    }
  }

  return null
}

export function extractTitle(obj: Record<string, unknown>, index: number): string {
  if (obj.title && typeof obj.title === 'string') return obj.title
  if (obj.name && typeof obj.name === 'string') return obj.name
  if (obj.id !== undefined) return String(obj.id)
  return `Item #${index + 1}`
}

export function generateItemId(index: number): string {
  return `item-${index}-${Date.now()}`
}
