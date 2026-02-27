'use client'

import { useStore } from '@/store'
import UploadPanel from '@/components/UploadPanel'
import TabsBar from '@/components/TabsBar'
import MetricsPanel from '@/components/MetricsPanel'
import CardsGrid from '@/components/CardsGrid'
import ActionBar from '@/components/ActionBar'
import ValidationProgress from '@/components/ValidationProgress'

export default function Home() {
  const items = useStore((state) => state.items)
  const reset = useStore((state) => state.reset)
  const originalFileName = useStore((state) => state.originalFileName)

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            JSON Image Cleaner
          </h1>
          <p className="text-gray-600">
            Upload a JSON file to validate and filter objects by image URL status
          </p>
        </div>
        <UploadPanel />
      </main>
    )
  }

  return (
    <main className="min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              JSON Image Cleaner
            </h1>
            {originalFileName && (
              <p className="text-sm text-gray-500 mt-1">
                {originalFileName} • {items.length} items
              </p>
            )}
          </div>
          <button
            onClick={reset}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
          >
            Upload New File
          </button>
        </div>

        <ValidationProgress />

        <MetricsPanel />

        <div className="mt-4 mb-6">
          <TabsBar />
        </div>

        <CardsGrid />
      </div>

      <ActionBar />
    </main>
  )
}
