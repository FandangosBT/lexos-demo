"use client"
import type { } from 'react'

export type Client = {
  id: string
  tipo: 'PF' | 'PJ'
  nome: string
  documento: string
  email?: string
  telefone?: string
  area?: string
  responsavel?: string
}

const KEY_OVERRIDES = 'lexos_demo_clients_overrides_v1'
const KEY_DELETED = 'lexos_demo_clients_deleted_v1'

function safeParse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export async function fetchBaseClients(): Promise<Client[]> {
  const resp = await fetch('/api/mock/clients', { cache: 'no-store' })
  return await resp.json()
}

export function loadOverrides(): Record<string, Client> {
  if (typeof window === 'undefined') return {}
  return safeParse<Record<string, Client>>(localStorage.getItem(KEY_OVERRIDES), {})
}

export function saveOverrides(map: Record<string, Client>) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY_OVERRIDES, JSON.stringify(map))
}

export function loadDeleted(): string[] {
  if (typeof window === 'undefined') return []
  return safeParse<string[]>(localStorage.getItem(KEY_DELETED), [])
}

export function saveDeleted(ids: string[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY_DELETED, JSON.stringify(ids))
}

export async function getClientsMerged(): Promise<Client[]> {
  const base = await fetchBaseClients()
  const overrides = loadOverrides()
  const deleted = new Set(loadDeleted())
  const map = new Map<string, Client>()
  for (const c of base) {
    if (!deleted.has(c.id)) map.set(c.id, c)
  }
  for (const [id, c] of Object.entries(overrides)) {
    if (!deleted.has(id)) map.set(id, c)
  }
  return Array.from(map.values())
}

export async function getClientById(id: string): Promise<Client | undefined> {
  const all = await getClientsMerged()
  return all.find((c) => c.id === id)
}

export async function upsertClient(c: Client): Promise<void> {
  const overrides = loadOverrides()
  overrides[c.id] = c
  saveOverrides(overrides)
  const del = loadDeleted().filter((x) => x !== c.id)
  saveDeleted(del)
}

export async function deleteClient(id: string): Promise<void> {
  const del = new Set(loadDeleted())
  del.add(id)
  saveDeleted(Array.from(del))
}

