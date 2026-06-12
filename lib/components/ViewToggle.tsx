'use client'

import { useState } from 'react'

interface ViewToggleProps {
  options: { key: string; label: string }[]
  defaultKey?: string
  onChange?: (key: string) => void
}

export default function ViewToggle({ options, defaultKey, onChange }: ViewToggleProps) {
  const [active, setActive] = useState(defaultKey || options[0]?.key || '')

  const handleClick = (key: string) => {
    setActive(key)
    onChange?.(key)
  }

  return (
    <div className="inline-flex rounded-xl bg-gray-100 dark:bg-gray-800 p-1 ring-1 ring-black/10 dark:ring-white/10">
      {options.map((opt) => (
        <button
          key={opt.key}
          onClick={() => handleClick(opt.key)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            active === opt.key
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
