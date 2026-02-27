'use client'

import { useState } from 'react'
import { JsonItem, ImageStatus } from '@/types'

interface CardItemProps {
  item: JsonItem
  onToggle: () => void
}

const statusColors: Record<ImageStatus, string> = {
  loading: 'bg-yellow-100 text-yellow-800',
  valid: 'bg-green-100 text-green-800',
  broken: 'bg-red-100 text-red-800',
  timeout: 'bg-orange-100 text-orange-800',
}

const statusIcons: Record<ImageStatus, string> = {
  loading: '⏳',
  valid: '✓',
  broken: '✗',
  timeout: '⏱',
}

const cardStatusLabels: Record<string, string> = {
  all_valid: 'All Valid',
  any_valid: 'Has Valid',
  all_broken: 'All Broken',
  some_broken: 'Some Broken',
  no_images: 'No Images',
}

export default function CardItem({ item, onToggle }: CardItemProps) {
  const [showJson, setShowJson] = useState(false)
  const [expandedImages, setExpandedImages] = useState(false)

  const displayedImages = expandedImages 
    ? item.imageCandidates 
    : item.imageCandidates.slice(0, 4)

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden flex flex-col h-80">
      <div className="flex items-center justify-between p-3 border-b border-gray-100">
        <div className="flex items-center gap-3 min-w-0">
          <input
            type="checkbox"
            checked={item.selected}
            onChange={onToggle}
            className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
          />
          <h3 className="font-medium text-gray-900 truncate" title={item.title}>
            {item.title}
          </h3>
        </div>
        <span className={`
          text-xs px-2 py-1 rounded-full whitespace-nowrap
          ${item.status === 'all_valid' ? 'bg-green-100 text-green-800' : ''}
          ${item.status === 'any_valid' ? 'bg-blue-100 text-blue-800' : ''}
          ${item.status === 'all_broken' ? 'bg-red-100 text-red-800' : ''}
          ${item.status === 'some_broken' ? 'bg-orange-100 text-orange-800' : ''}
          ${item.status === 'no_images' ? 'bg-gray-100 text-gray-800' : ''}
        `}>
          {cardStatusLabels[item.status]}
        </span>
      </div>

      <div className="p-3 flex-1 overflow-hidden">
        {item.imageCandidates.length > 0 ? (
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-2">
              {displayedImages.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded overflow-hidden bg-gray-100">
                  <img
                    src={img.url}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23f3f4f6" width="100" height="100"/><text x="50" y="50" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="12">Error</text></svg>'
                    }}
                  />
                  <span 
                    className={`
                      absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs
                      ${statusColors[img.status]}
                    `}
                    title={img.status}
                  >
                    {statusIcons[img.status]}
                  </span>
                </div>
              ))}
            </div>
            {item.imageCandidates.length > 4 && !expandedImages && (
              <button
                onClick={() => setExpandedImages(true)}
                className="text-xs text-primary-600 hover:text-primary-700"
              >
                +{item.imageCandidates.length - 4} more images
              </button>
            )}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="text-green-600">{item.validCount} valid</span>
              <span className="text-red-600">{item.brokenCount} broken</span>
              {item.loadingCount > 0 && (
                <span className="text-yellow-600">{item.loadingCount} loading</span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-20 text-gray-400 text-sm">
            No image URLs detected
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={() => setShowJson(true)}
          className="w-full text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 py-1.5 rounded transition-colors"
        >
          View Full JSON
        </button>
      </div>

      {showJson && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowJson(false)}
        >
          <div 
            className="bg-white rounded-card max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(item.originalData, null, 2))
                  }}
                  className="text-sm px-3 py-1.5 bg-primary-50 text-primary-600 rounded hover:bg-primary-100 transition-colors"
                >
                  Copy
                </button>
                <button
                  onClick={() => setShowJson(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <pre className="p-4 overflow-auto flex-1 text-xs bg-gray-50">
              {JSON.stringify(item.originalData, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
