"use client"

export type QueryPrefs = {
  useCache: boolean
  cacheTtlMin: number
  retries: number
}

const KEY = 'lexos_demo_query_prefs_v1'

function parse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export function getDefaultPrefs(): QueryPrefs {
  return { useCache: true, cacheTtlMin: 30, retries: 0 }
}

export function loadQueryPrefs(): QueryPrefs {
  if (typeof window === 'undefined') return getDefaultPrefs()
  return parse<QueryPrefs>(localStorage.getItem(KEY), getDefaultPrefs())
}

export function saveQueryPrefs(p: QueryPrefs) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(p))
}

