export type Category = '工作' | '个人' | '学习' | '生活' | '其他'

export type Priority = 'high' | 'medium' | 'low'

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  category: Category
  tags: string[]
  priority: Priority
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export type SortBy = 'createdAt' | 'dueDate' | 'priority'
export type FilterStatus = 'all' | 'active' | 'completed'
