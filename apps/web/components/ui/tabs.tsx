"use client"
import * as React from 'react'
import clsx from 'clsx'

type Tab = { id: string; label: string }

export function Tabs({ tabs, value, onChange }: { tabs: Tab[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="flex gap-2">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={clsx(
            'px-3 py-2 rounded text-sm',
            value === t.id ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900' : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700'
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

