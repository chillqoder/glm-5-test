import { findAllStrings, isLikelyImageUrl } from '@/lib/utils'

describe('findAllStrings', () => {
  it('should find all strings in a simple object', () => {
    const obj = { name: 'John', age: 30, city: 'NYC' }
    const result = findAllStrings(obj)
    expect(result).toHaveLength(2)
    expect(result.map(r => r.value)).toContain('John')
    expect(result.map(r => r.value)).toContain('NYC')
  })

  it('should find strings in nested objects', () => {
    const obj = {
      user: {
        name: 'Jane',
        profile: {
          bio: 'Developer'
        }
      }
    }
    const result = findAllStrings(obj)
    expect(result).toHaveLength(2)
    expect(result.map(r => r.value)).toContain('Jane')
    expect(result.map(r => r.value)).toContain('Developer')
  })

  it('should find strings in arrays', () => {
    const obj = {
      tags: ['tag1', 'tag2', 'tag3']
    }
    const result = findAllStrings(obj)
    expect(result).toHaveLength(3)
    expect(result.map(r => r.value)).toEqual(['tag1', 'tag2', 'tag3'])
  })

  it('should handle empty objects', () => {
    const result = findAllStrings({})
    expect(result).toHaveLength(0)
  })

  it('should handle null values', () => {
    const obj = { name: null, city: 'NYC' }
    const result = findAllStrings(obj)
    expect(result).toHaveLength(1)
    expect(result[0].value).toBe('NYC')
  })

  it('should handle arrays at root', () => {
    const arr = ['a', 'b', 'c']
    const result = findAllStrings(arr)
    expect(result).toHaveLength(3)
  })
})

describe('isLikelyImageUrl', () => {
  it('should identify URLs with image extensions', () => {
    expect(isLikelyImageUrl('https://example.com/image.jpg')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.jpeg')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.png')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.gif')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.webp')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.avif')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.bmp')).toBe(true)
  })

  it('should identify URLs with query parameters', () => {
    expect(isLikelyImageUrl('https://example.com/image.jpg?width=200')).toBe(true)
    expect(isLikelyImageUrl('https://example.com/image.png?v=123&size=large')).toBe(true)
  })

  it('should reject URLs without http/https', () => {
    expect(isLikelyImageUrl('image.jpg')).toBe(false)
    expect(isLikelyImageUrl('/path/to/image.png')).toBe(false)
    expect(isLikelyImageUrl('ftp://example.com/image.jpg')).toBe(false)
  })

  it('should handle null and undefined', () => {
    expect(isLikelyImageUrl(null as any)).toBe(false)
    expect(isLikelyImageUrl(undefined as any)).toBe(false)
    expect(isLikelyImageUrl('')).toBe(false)
  })

  it('should allow short URLs without extension', () => {
    expect(isLikelyImageUrl('https://i.imgur.com/abc123')).toBe(true)
  })

  it('should reject long URLs without extension', () => {
    const longUrl = 'https://example.com/' + 'a'.repeat(200) + '/noextension'
    expect(isLikelyImageUrl(longUrl)).toBe(false)
  })
})
