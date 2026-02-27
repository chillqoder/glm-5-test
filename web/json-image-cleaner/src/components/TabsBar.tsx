'use client'

import { TabType } from '@/types'
import { useStore } from '@/store'

const tabs: { key: TabType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'all_valid', label: 'All Valid' },
  { key: 'any_valid', label: 'Any Valid' },
  { key: 'some_broken', label: 'Some Broken' },
  { key: 'all_broken', label: 'All Broken' },
  { key: 'no_images', label: 'No Images' },
  { key: 'selected', label: 'Selected' },
]

export default function TabsBar() {
  const currentTab = useStore((state) => state.currentTab)
  const setCurrentTab = useStore((state) => state.setCurrentTab)
  const getFilteredItems = useStore((state) => state.getFilteredItems)
  
  const filteredItems = getFilteredItems()

  return (
    <div className="flex flex-wrap gap-1 border-b border-gray-200 pb-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setCurrentTab(tab.key)}
          className={`
            px-4 py-2 text-sm font-medium rounded transition-colors
            ${currentTab === tab.key
              ? 'bg-primary-100 text-primary-700'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }
          `}
        >
          {tab.label}
          <span className={`
            ml-2 px-2 py-0.5 rounded-full text-xs
            ${currentTab === tab.key ? 'bg-primary-200 text-primary-800' : 'bg-gray-200 text-gray-600'}
          `}>
            {tab.key === 'all' 
              ? useStore.getState().items.length 
              : tab.key === 'selected'
                ? useStore.getState().items.filter(i => i.selected).length
                : filteredItems.length
            }
          </span>
        </button>
      ))}
    </div>
  )
}
