'use client'

import { useState } from 'react'

interface TagInputProps {
  tags: string[]
  onChange: (tags: string[]) => void
}

export default function TagInput({ tags, onChange }: TagInputProps) {
  const [input, setInput] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const tag = input.trim()
      if (tag && !tags.includes(tag)) {
        onChange([...tags, tag])
      }
      setInput('')
    }
  }

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#292524] px-3 py-2 focus-within:border-[#e8934a] focus-within:ring-2 focus-within:ring-[#e8934a]/15 transition-all">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-md bg-[#fef7f0] px-2 py-0.5 text-xs font-medium text-[#e8934a]"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            className="ml-0.5 inline-flex leading-none hover:text-[#d97732]"
          >
            &times;
          </button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? '输入标签后回车...' : ''}
        className="min-w-[80px] flex-1 border-0 bg-transparent p-0 text-sm outline-none placeholder:text-stone-400 text-[#2d2a24] dark:text-stone-200"
      />
    </div>
  )
}
