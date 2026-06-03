import type { Category, Priority } from '@/types/todo'

export const CATEGORIES: Category[] = ['工作', '个人', '学习', '生活', '其他']

export const CATEGORY_COLORS: Record<Category, string> = {
  '工作': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  '个人': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  '学习': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  '生活': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  '其他': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
}

export const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'high', label: '高', color: 'text-red-500' },
  { value: 'medium', label: '中', color: 'text-yellow-500' },
  { value: 'low', label: '低', color: 'text-green-500' },
]

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 3,
  medium: 2,
  low: 1,
}

export const STORAGE_KEY = 'dbsx_todos'
