'use client'

import { useStore } from '@/store'
import CardItem from './CardItem'

export default function CardsGrid() {
  const getFilteredItems = useStore((state) => state.getFilteredItems)
  const toggleItemSelection = useStore((state) => state.toggleItemSelection)
  const items = getFilteredItems()

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        No items to display
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <CardItem
          key={item.id}
          item={item}
          onToggle={() => toggleItemSelection(item.id)}
        />
      ))}
    </div>
  )
}
