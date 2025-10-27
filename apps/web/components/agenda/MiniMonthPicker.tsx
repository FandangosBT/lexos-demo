"use client"
import * as React from 'react'

export function MiniMonthPicker({ date, onChange }: { date: Date; onChange: (d: Date) => void }) {
  const month = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  function addMonths(n: number) {
    const d = new Date(date)
    d.setMonth(d.getMonth() + n)
    onChange(d)
  }
  return (
    <div className="flex items-center gap-2 text-sm">
      <button className="rounded border px-2 py-1" onClick={() => addMonths(-1)}>◀</button>
      <span className="min-w-[140px] text-center capitalize">{month}</span>
      <button className="rounded border px-2 py-1" onClick={() => addMonths(1)}>▶</button>
    </div>
  )
}

