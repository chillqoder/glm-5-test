'use client'

import { useStore } from '@/store'

export default function ValidationProgress() {
  const isLoading = useStore((state) => state.isLoading)
  const validationProgress = useStore((state) => state.validationProgress)
  const rescanImages = useStore((state) => state.rescanImages)
  const items = useStore((state) => state.items)

  if (items.length === 0) return null

  const progress = validationProgress.total > 0
    ? Math.round((validationProgress.current / validationProgress.total) * 100)
    : 0

  return (
    <div className="bg-gray-50 rounded-card p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-600">
          Image Validation Progress
        </span>
        <span className="text-sm font-medium text-gray-700">
          {validationProgress.current} / {validationProgress.total}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
        <div
          className="bg-primary-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {isLoading ? 'Validating...' : 'Validation complete'}
        </span>
        <button
          onClick={rescanImages}
          disabled={isLoading}
          className={`
            text-xs px-3 py-1 rounded transition-colors
            ${isLoading
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
            }
          `}
        >
          Re-scan Images
        </button>
      </div>
    </div>
  )
}
