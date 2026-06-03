'use client'

import { useState, useEffect } from 'react'
import type { Todo, Category, Priority } from '@/types/todo'
import { CATEGORIES, PRIORITIES } from '@/utils/constants'
import TagInput from './TagInput'

interface TodoFormProps {
  onSubmit: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void
  editingTodo?: Todo | null
  onCancelEdit?: () => void
}

export default function TodoForm({ onSubmit, editingTodo, onCancelEdit }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<Category>('其他')
  const [tags, setTags] = useState<string[]>([])
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title)
      setDescription(editingTodo.description ?? '')
      setCategory(editingTodo.category)
      setTags(editingTodo.tags)
      setPriority(editingTodo.priority)
      setDueDate(editingTodo.dueDate ?? '')
    }
  }, [editingTodo])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      completed: editingTodo?.completed ?? false,
      category,
      tags,
      priority,
      dueDate: dueDate || undefined,
    })

    if (!editingTodo) {
      setTitle('')
      setDescription('')
      setCategory('其他')
      setTags([])
      setPriority('medium')
      setDueDate('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] p-4 sm:p-5 shadow-sm"
    >
      <div className="space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="添加待办事项..."
          className="w-full border-0 bg-transparent px-0 text-base font-medium outline-none placeholder:text-stone-400 text-[#2d2a24] dark:text-stone-200"
          autoFocus
        />

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="描述（可选）"
          className="w-full border-0 bg-transparent px-0 text-sm outline-none placeholder:text-stone-400 text-[#78716c] dark:text-stone-400"
        />

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-1.5 text-xs text-[#2d2a24] dark:text-stone-200 outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="dark:bg-[#292524] dark:text-stone-200">
                {cat}
              </option>
            ))}
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-1.5 text-xs text-[#2d2a24] dark:text-stone-200 outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value} className="dark:bg-[#292524] dark:text-stone-200">
                {p.label}优先级
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-1.5 text-xs text-[#2d2a24] dark:text-stone-200 outline-none [color-scheme:light] dark:[color-scheme:dark]"
          />
        </div>

        <TagInput tags={tags} onChange={setTags} />

        <div className="flex items-center justify-between pt-2 border-t border-stone-200 dark:border-stone-700">
          <div className="flex gap-2 mt-2">
            <button
              type="submit"
              className="rounded-lg bg-[#e8934a] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#d97732] transition-colors"
            >
              {editingTodo ? '保存修改' : '添加事项'}
            </button>
            {editingTodo && onCancelEdit && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-4 py-1.5 text-xs font-medium text-[#78716c] dark:text-stone-400 transition-all hover:text-[#2d2a24] dark:hover:text-stone-200"
              >
                取消
              </button>
            )}
          </div>
          {!editingTodo && (
            <span className="text-xs text-[#78716c] mt-2">
              ⏎ 回车快速添加
            </span>
          )}
        </div>
      </div>
    </form>
  )
}
