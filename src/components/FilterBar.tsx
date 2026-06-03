'use client'

import type { Priority, FilterStatus, SortBy } from '@/types/todo'
import { PRIORITIES } from '@/utils/constants'

interface FilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  status: FilterStatus
  onStatusChange: (value: FilterStatus) => void
  priority: Priority | null
  onPriorityChange: (value: Priority | null) => void
  sortBy: SortBy
  onSortByChange: (value: SortBy) => void
}

export default function FilterBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  sortBy,
  onSortByChange,
}: FilterBarProps) {
  return (
    <div className="space-y-4">
      {/* 搜索框 */}
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-3.5 top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-stone-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜索待办事项..."
          className="w-full rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-4 py-2.5 pl-10 text-sm outline-none text-[#2d2a24] dark:text-stone-200 placeholder:text-stone-400 focus:border-[#e8934a] focus:ring-2 focus:ring-[#e8934a]/15 transition-all"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* 状态筛选 */}
        <div className="inline-flex rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] p-0.5">
          {[
            { value: 'all' as const, label: '全部' },
            { value: 'active' as const, label: '进行中' },
            { value: 'completed' as const, label: '已完成' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => onStatusChange(opt.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                status === opt.value
                  ? 'bg-[#e8934a] text-white shadow-sm'
                  : 'text-[#78716c] hover:text-[#2d2a24] dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* 优先级筛选 */}
        <select
          value={priority ?? ''}
          onChange={(e) => onPriorityChange((e.target.value as Priority) || null)}
          className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-1.5 text-xs text-[#2d2a24] dark:text-stone-200 outline-none"
        >
          <option value="" className="dark:bg-[#292524] dark:text-stone-200">所有优先级</option>
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value} className="dark:bg-[#292524] dark:text-stone-200">
              {p.label}优先级
            </option>
          ))}
        </select>

        {/* 排序 */}
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value as SortBy)}
          className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-1.5 text-xs text-[#2d2a24] dark:text-stone-200 outline-none"
        >
          <option value="createdAt" className="dark:bg-[#292524] dark:text-stone-200">按创建时间</option>
          <option value="dueDate" className="dark:bg-[#292524] dark:text-stone-200">按截止日期</option>
          <option value="priority" className="dark:bg-[#292524] dark:text-stone-200">按优先级</option>
        </select>
      </div>
    </div>
  )
}
