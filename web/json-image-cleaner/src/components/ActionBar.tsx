'use client'

import { useStore } from '@/store'

export default function ActionBar() {
  const selectByStatus = useStore((state) => state.selectByStatus)
  const selectAll = useStore((state) => state.selectAll)
  const deselectAll = useStore((state) => state.deselectAll)
  const invertSelection = useStore((state) => state.invertSelection)
  const exportSelected = useStore((state) => state.exportSelected)
  const getMetrics = useStore((state) => state.getMetrics)
  const metrics = getMetrics()
  const isLoading = useStore((state) => state.isLoading)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-500 mr-2">Select:</span>
            <button
              onClick={() => selectByStatus('all_valid')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              disabled={isLoading}
            >
              All Valid
            </button>
            <button
              onClick={() => selectByStatus('any_valid')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              disabled={isLoading}
            >
              Any Valid
            </button>
            <button
              onClick={selectAll}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              disabled={isLoading}
            >
              All
            </button>
            <button
              onClick={deselectAll}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              disabled={isLoading}
            >
              None
            </button>
            <button
              onClick={invertSelection}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              disabled={isLoading}
            >
              Invert
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {metrics.selected} selected
            </span>
            <button
              onClick={exportSelected}
              disabled={metrics.selected === 0 || isLoading}
              className={`
                px-4 py-2 text-sm font-medium rounded transition-colors
                ${metrics.selected > 0
                  ? 'bg-primary-500 hover:bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              Export Selected
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
