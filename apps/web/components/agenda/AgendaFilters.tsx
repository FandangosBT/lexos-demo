"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'

export function AgendaFilters({ date, onChange, q, onSearch }: { date: Date; onChange: (d: Date) => void; q?: string; onSearch?: (s: string) => void }) {
  const router = useRouter()
  function setToday() { onChange(new Date()) }
  function prevWeek() { const d = new Date(date); d.setDate(d.getDate() - 7); onChange(d) }
  function nextWeek() { const d = new Date(date); d.setDate(d.getDate() + 7); onChange(d) }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1">
        <button className="rounded border px-2 py-1 text-sm" onClick={prevWeek}>◀ Semana</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={setToday}>Hoje</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={nextWeek}>Semana ▶</button>
      </div>
      <div className="text-sm text-gray-600">
        Semana de {date.toLocaleDateString('pt-BR')}
      </div>
      <div className="ml-auto flex items-center gap-2">
        {onSearch && (
          <input
            className="rounded border px-2 py-1 text-sm"
            placeholder="Buscar título/local"
            value={q || ''}
            onChange={(e)=>onSearch?.(e.target.value)}
          />
        )}
        <button className="rounded border px-2 py-1 text-sm" onClick={() => router.push('/agenda/imprimir')}>Imprimir</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={() => router.push('/agenda/novo')}>Novo</button>
        <button className="rounded border px-2 py-1 text-sm" onClick={() => router.push('/agenda/dia')}>Dia</button>
      </div>
    </div>
  )
}
