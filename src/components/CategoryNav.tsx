'use client'

import type { Category } from '@/types/todo'
import { CATEGORIES } from '@/utils/constants'

interface CategoryNavProps {
  selected: string
  onSelect: (category: string) => void
}

export default function CategoryNav({ selected, onSelect }: CategoryNavProps) {
  return (
    <nav className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('全部')}
        className={`text-sm px-3 py-1.5 rounded-lg transition-all ${
          selected === '全部'
            ? 'font-medium text-white bg-[#e8934a] dark:bg-[#e8934a]'
            : 'text-[#78716c] hover:text-[#2d2a24] dark:text-stone-400 dark:hover:text-stone-200'
        }`}
      >
        全部
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`text-sm px-3 py-1.5 rounded-lg transition-all ${
            selected === cat
              ? 'font-medium text-white bg-[#e8934a] dark:bg-[#e8934a]'
              : 'text-[#78716c] hover:text-[#2d2a24] dark:text-stone-400 dark:hover:text-stone-200'
          }`}
        >
          {cat}
        </button>
      ))}
    </nav>
  )
}
