'use client'

import { useStore } from '@/store'
import { TabType, Metrics } from '@/types'

interface MetricItem {
  label: string
  key: keyof Metrics
  tab?: TabType
  color: string
}

const metrics: MetricItem[] = [
  { label: 'Total', key: 'total', color: 'text-gray-700' },
  { label: 'No Images', key: 'noImages', tab: 'no_images', color: 'text-gray-500' },
  { label: 'Any Valid', key: 'anyValid', tab: 'any_valid', color: 'text-green-600' },
  { label: 'All Valid', key: 'allValid', tab: 'all_valid', color: 'text-green-700' },
  { label: 'Any Broken', key: 'anyBroken', tab: 'some_broken', color: 'text-red-600' },
  { label: 'Selected', key: 'selected', tab: 'selected', color: 'text-primary-600' },
]

export default function MetricsPanel() {
  const getMetrics = useStore((state) => state.getMetrics)
  const setCurrentTab = useStore((state) => state.setCurrentTab)
  const metricsData = getMetrics()

  return (
    <div className="flex flex-wrap gap-6 py-3 text-sm">
      {metrics.map((metric) => (
        <button
          key={metric.key}
          onClick={() => metric.tab && setCurrentTab(metric.tab)}
          className={`flex items-center gap-2 ${metric.tab ? 'cursor-pointer hover:opacity-75' : 'cursor-default'}`}
          disabled={!metric.tab}
        >
          <span className="text-gray-500">{metric.label}:</span>
          <span className={`font-semibold ${metric.color}`}>
            {metricsData[metric.key as keyof typeof metricsData]}
          </span>
        </button>
      ))}
    </div>
  )
}
