"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { maskCnj } from '../../lib/cnj'

export function GlobalSearch() {
  const [q, setQ] = React.useState('')
  const router = useRouter()
  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!q) return
    router.push('/buscar')
  }
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <input
        value={q}
        onChange={(e) => setQ(maskCnj(e.target.value))}
        placeholder="Buscar CNJ..."
        className="rounded border px-3 py-2 text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
      />
      <button className="rounded bg-gray-900 text-white px-3 py-2 text-sm dark:bg-gray-100 dark:text-gray-900">Buscar</button>
    </form>
  )
}

