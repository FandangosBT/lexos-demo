"use client"
import type { AgendaEvent } from '../components/agenda/types'

const KEY_OVERRIDES = 'lexos_demo_agenda_overrides_v1'
const KEY_DELETED = 'lexos_demo_agenda_deleted_v1'

function parse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export async function fetchBaseAgenda(): Promise<AgendaEvent[]> {
  const r = await fetch('/api/mock/agenda', { cache: 'no-store' })
  return await r.json()
}

export function loadOverrides(): Record<string, AgendaEvent> {
  if (typeof window === 'undefined') return {}
  return parse<Record<string, AgendaEvent>>(localStorage.getItem(KEY_OVERRIDES), {})
}

export function saveOverrides(map: Record<string, AgendaEvent>) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY_OVERRIDES, JSON.stringify(map))
}

export function loadDeleted(): string[] {
  if (typeof window === 'undefined') return []
  return parse<string[]>(localStorage.getItem(KEY_DELETED), [])
}

export function saveDeleted(ids: string[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY_DELETED, JSON.stringify(ids))
}

export async function getAgendaMerged(): Promise<AgendaEvent[]> {
  const base = await fetchBaseAgenda()
  const overrides = loadOverrides()
  const deleted = new Set(loadDeleted())
  const map = new Map<string, AgendaEvent>()
  for (const e of base) if (!deleted.has(e.id)) map.set(e.id, e)
  for (const [id, e] of Object.entries(overrides)) if (!deleted.has(id)) map.set(id, e)
  return Array.from(map.values()).sort((a, b) => +new Date(a.dateStart) - +new Date(b.dateStart))
}

export async function getEventsInRange(fromIso: string, toIso: string): Promise<AgendaEvent[]> {
  const all = await getAgendaMerged()
  const from = new Date(fromIso).getTime()
  const to = new Date(toIso).getTime()
  return all.filter((e) => new Date(e.dateEnd).getTime() >= from && new Date(e.dateStart).getTime() <= to)
}

export async function getEvent(id: string): Promise<AgendaEvent | undefined> {
  const all = await getAgendaMerged()
  return all.find((e) => e.id === id)
}

export async function upsertEvent(e: AgendaEvent): Promise<void> {
  const overrides = loadOverrides()
  overrides[e.id] = e
  saveOverrides(overrides)
  const del = loadDeleted().filter((x) => x !== e.id)
  saveDeleted(del)
}

export async function deleteEvent(id: string): Promise<void> {
  const del = new Set(loadDeleted())
  del.add(id)
  saveDeleted(Array.from(del))
}

