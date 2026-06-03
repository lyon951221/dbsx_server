'use client'

import { useState, useCallback } from 'react'
import type { Todo, Category, Priority, FilterStatus, SortBy } from '@/types/todo'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEY } from '@/utils/constants'
import { generateId, filterTodos } from '@/utils/helpers'
import CategoryNav from '@/components/CategoryNav'
import FilterBar from '@/components/FilterBar'
import TodoList from '@/components/TodoList'
import TodoForm from '@/components/TodoForm'

export default function Home() {
  const [todos, setTodos, isLoaded] = useLocalStorage<Todo[]>(STORAGE_KEY, [])
  const [selectedCategory, setSelectedCategory] = useState<string>('全部')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<FilterStatus>('all')
  const [priority, setPriority] = useState<Priority | null>(null)
  const [sortBy, setSortBy] = useState<SortBy>('createdAt')
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  const handleSubmit = useCallback(
    (data: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => {
      if (editingTodo) {
        setTodos((prev) =>
          prev.map((t) =>
            t.id === editingTodo.id
              ? { ...t, ...data, updatedAt: new Date().toISOString() }
              : t
          )
        )
        setEditingTodo(null)
      } else {
        const now = new Date().toISOString()
        const newTodo: Todo = {
          ...data,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        }
        setTodos((prev) => [newTodo, ...prev])
      }
    },
    [editingTodo, setTodos]
  )

  const handleToggle = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t
        )
      )
    },
    [setTodos]
  )

  const handleDelete = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((t) => t.id !== id))
      if (editingTodo?.id === id) {
        setEditingTodo(null)
      }
    },
    [setTodos, editingTodo]
  )

  const filteredTodos = filterTodos(todos, {
    category: selectedCategory,
    status,
    priority,
    search,
    sortBy,
  })

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="loading-spinner" />
      </div>
    )
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      {/* 头部 */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="gradient-text">待办事项</span>
        </h1>
        <div className="mt-3 h-px bg-gradient-to-r from-[#e8934a]/30 via-[#f7b955]/30 to-transparent" />
        <p className="mt-3 text-sm text-[#78716c]">
          共 {todos.length} 项，<span className="text-[#e8934a]">{activeCount}</span> 项进行中，<span className="text-[#86b386]">{completedCount}</span> 项已完成
        </p>
      </header>

      <div className="space-y-6">
        {/* 分类导航 */}
        <section>
          <CategoryNav selected={selectedCategory} onSelect={setSelectedCategory} />
        </section>

        {/* 筛选栏 */}
        <section>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            priority={priority}
            onPriorityChange={setPriority}
            sortBy={sortBy}
            onSortByChange={setSortBy}
          />
        </section>

        {/* 待办列表 */}
        <section>
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onEdit={setEditingTodo}
            onDelete={handleDelete}
          />
        </section>
      </div>

      {/* 添加/编辑表单 */}
      <section className="mt-8">
        <TodoForm
          key={editingTodo?.id ?? 'new'}
          onSubmit={handleSubmit}
          editingTodo={editingTodo}
          onCancelEdit={() => setEditingTodo(null)}
        />
      </section>
    </main>
  )
}
