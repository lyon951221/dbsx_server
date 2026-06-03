'use client'

import type { Todo } from '@/types/todo'
import { CATEGORY_COLORS, PRIORITIES } from '@/utils/constants'
import { formatDate, isOverdue } from '@/utils/helpers'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const priorityLabel = PRIORITIES.find((p) => p.value === todo.priority)

  const priorityDotColor =
    todo.priority === 'high'
      ? 'bg-red-400'
      : todo.priority === 'medium'
        ? 'bg-yellow-400'
        : 'bg-green-400'

  return (
    <div
      className={`todo-enter rounded-xl border transition-all hover:shadow-md ${
        todo.completed
          ? 'border-stone-100 dark:border-stone-700/50 opacity-60 bg-white dark:bg-[#292524]'
          : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524]'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3 sm:gap-4">
          {/* 勾选框 */}
          <button
            onClick={() => onToggle(todo.id)}
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
              todo.completed
                ? 'bg-[#86b386] border-[#86b386] text-white'
                : 'border-stone-300 hover:border-[#e8934a] dark:border-stone-500 dark:hover:border-[#e8934a]'
            }`}
          >
            {todo.completed && (
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            )}
          </button>

          {/* 内容 */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3
                  className={`text-sm font-medium leading-relaxed ${
                    todo.completed
                      ? 'text-[#86b386] line-through'
                      : 'text-[#2d2a24] dark:text-stone-200'
                  }`}
                >
                  {todo.title}
                </h3>
                {todo.description && (
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      todo.completed
                        ? 'text-stone-300 dark:text-stone-600'
                        : 'text-[#78716c] dark:text-stone-400'
                    }`}
                  >
                    {todo.description}
                  </p>
                )}
              </div>

              {/* 操作按钮 */}
              <div className="flex shrink-0 gap-1 opacity-0 transition-all duration-200 group-hover:opacity-100">
                <button
                  onClick={() => onEdit(todo)}
                  className="rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-[#fef7f0] hover:text-[#e8934a] dark:hover:bg-[#e8934a]/10"
                  title="编辑"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(todo.id)}
                  className="rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                  title="删除"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>

            {/* 元信息 */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {/* 分类标签 */}
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[todo.category]}`}
              >
                {todo.category}
              </span>

              {/* 优先级 */}
              <span className="inline-flex items-center text-xs font-medium" style={{ color: priorityLabel?.color }}>
                <span className={`priority-dot ${priorityDotColor}`} />
                {priorityLabel?.label}优先级
              </span>

              {/* 标签 */}
              {todo.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md bg-[#fef7f0] px-2 py-0.5 text-xs font-medium text-[#e8934a]"
                >
                  {tag}
                </span>
              ))}

              {/* 截止日期 */}
              {todo.dueDate && (
                <span
                  className={`text-xs ${
                    !todo.completed && isOverdue(todo.dueDate)
                      ? 'font-medium text-red-500'
                      : 'text-[#78716c] dark:text-stone-400'
                  }`}
                >
                  {isOverdue(todo.dueDate) && !todo.completed ? (
                    <span className="inline-flex items-center gap-1">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                      已逾期
                    </span>
                  ) : (
                    <>截止: {formatDate(todo.dueDate)}</>
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
