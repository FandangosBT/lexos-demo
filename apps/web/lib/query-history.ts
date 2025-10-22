"use client"

export type QueryResult = any
export type HistoryItem = { cnj: string; ts: number; data: QueryResult }

const KEY = 'lexos_demo_query_history_v1'
const MAX_ITEMS = 20

function parse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export function loadHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return []
  return parse<HistoryItem[]>(localStorage.getItem(KEY), [])
}

export function saveHistory(list: HistoryItem[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX_ITEMS)))
}

export function addHistory(cnj: string, data: QueryResult) {
  const list = loadHistory()
  const filtered = list.filter((i) => i.cnj !== cnj)
  filtered.push({ cnj, ts: Date.now(), data })
  saveHistory(filtered)
}

export function getCached(cnj: string, ttlMin: number): HistoryItem | null {
  const list = loadHistory()
  const item = list.reverse().find((i) => i.cnj === cnj) || null
  if (!item) return null
  const ageMs = Date.now() - item.ts
  return ageMs <= ttlMin * 60_000 ? item : null
}

