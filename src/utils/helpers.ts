import type { Todo, Priority, FilterStatus, SortBy } from '@/types/todo'
import { PRIORITY_ORDER } from './constants'

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function filterTodos(
  todos: Todo[],
  options: {
    category?: string | null
    status: FilterStatus
    priority?: Priority | null
    search: string
    sortBy: SortBy
  }
): Todo[] {
  let filtered = [...todos]

  if (options.category && options.category !== '全部') {
    filtered = filtered.filter((t) => t.category === options.category)
  }

  if (options.status === 'active') {
    filtered = filtered.filter((t) => !t.completed)
  } else if (options.status === 'completed') {
    filtered = filtered.filter((t) => t.completed)
  }

  if (options.priority) {
    filtered = filtered.filter((t) => t.priority === options.priority)
  }

  if (options.search.trim()) {
    const keyword = options.search.toLowerCase()
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(keyword) ||
        (t.description && t.description.toLowerCase().includes(keyword)) ||
        t.tags.some((tag) => tag.toLowerCase().includes(keyword))
    )
  }

  if (options.sortBy === 'priority') {
    filtered.sort((a, b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority])
  } else if (options.sortBy === 'dueDate') {
    const getDateVal = (t: Todo) => (t.dueDate ? new Date(t.dueDate).getTime() : Infinity)
    filtered.sort((a, b) => getDateVal(a) - getDateVal(b))
  } else {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  return filtered
}

export function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false
  return new Date(dueDate) < new Date(new Date().toDateString())
}
