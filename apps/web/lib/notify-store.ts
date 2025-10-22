"use client"

export type NotifyStatus = 'novo' | 'lido' | 'falho'
export type NotifyChannel = 'email' | 'whatsapp' | 'web'

export type NotifyLog = { at: string; status: string; detail?: string }
export type Notification = {
  id: string
  cnj: string
  title: string
  message: string
  channel: NotifyChannel
  status: NotifyStatus
  createdAt: string
  logs: NotifyLog[]
}

const KEY_OVERRIDES = 'lexos_demo_notify_overrides_v1'
const KEY_DELETED = 'lexos_demo_notify_deleted_v1'

function parse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export async function fetchBaseNotifications(): Promise<Notification[]> {
  const r = await fetch('/api/mock/notifications', { cache: 'no-store' })
  return await r.json()
}

export function loadOverrides(): Record<string, Notification> {
  if (typeof window === 'undefined') return {}
  return parse<Record<string, Notification>>(localStorage.getItem(KEY_OVERRIDES), {})
}

export function saveOverrides(map: Record<string, Notification>) {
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

export async function getNotificationsMerged(): Promise<Notification[]> {
  const base = await fetchBaseNotifications()
  const overrides = loadOverrides()
  const deleted = new Set(loadDeleted())
  const map = new Map<string, Notification>()
  for (const n of base) {
    if (!deleted.has(n.id)) map.set(n.id, n)
  }
  for (const [id, n] of Object.entries(overrides)) {
    if (!deleted.has(id)) map.set(id, n)
  }
  return Array.from(map.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function markAsRead(id: string) {
  const overrides = loadOverrides()
  const now = new Date().toISOString()
  const current = overrides[id] || null
  let next = current
  if (!next) {
    // need to seed from base
    const base = await fetchBaseNotifications()
    const found = base.find((n) => n.id === id)
    if (found) next = { ...found }
  }
  if (!next) return
  next.status = 'lido'
  next.logs = [...(next.logs || []), { at: now, status: 'read', detail: 'Marcado como lido na demo' }]
  overrides[id] = next
  saveOverrides(overrides)
}

export async function addNotification(n: Omit<Notification, 'id' | 'createdAt' | 'logs'> & { logs?: NotifyLog[] }) {
  const overrides = loadOverrides()
  const id = `n${Date.now()}`
  const createdAt = new Date().toISOString()
  const full: Notification = {
    id,
    createdAt,
    logs: [{ at: createdAt, status: 'queued', detail: 'Criado manualmente na demo' }, ...(n.logs || [])],
    ...n,
  }
  overrides[id] = full
  saveOverrides(overrides)
}

