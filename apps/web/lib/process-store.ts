"use client"
import { onlyDigits } from './cnj'

export type ProcessStatus = 'Em andamento' | 'Encerrado' | 'Aguardando movimentação'

export type Process = {
  cnj: string
  cliente_id: string
  responsavel: string
  area?: string
  status: ProcessStatus
}

export type Movement = { data?: string; date?: string; descricao?: string; description?: string }
export type Comment = { id: string; cnj: string; author: string; text: string; createdAt: string }
export type Attachment = { id: string; cnj: string; title: string; url: string; createdAt: string }

const KEY_OVERRIDES = 'lexos_demo_process_overrides_v1'
const KEY_DELETED = 'lexos_demo_process_deleted_v1'
const seenKey = (cnj: string) => `lexos_demo_process_seen_${onlyDigits(cnj)}`
const commentsKey = (cnj: string) => `lexos_demo_process_comments_${onlyDigits(cnj)}`
const attachKey = (cnj: string) => `lexos_demo_process_attachments_${onlyDigits(cnj)}`

function safeParse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export async function fetchBaseProcesses(): Promise<Process[]> {
  const r = await fetch('/api/mock/processes', { cache: 'no-store' })
  return await r.json()
}

export async function fetchProcessData(cnj: string): Promise<{ process: Process; cliente?: any; movements: Movement[] }> {
  const r = await fetch(`/api/mock/processes/${encodeURIComponent(cnj)}`, { cache: 'no-store' })
  return await r.json()
}

export function loadOverrides(): Record<string, Process> {
  if (typeof window === 'undefined') return {}
  return safeParse<Record<string, Process>>(localStorage.getItem(KEY_OVERRIDES), {})
}

export function saveOverrides(map: Record<string, Process>) {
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

export async function getProcessesMerged(): Promise<Process[]> {
  const base = await fetchBaseProcesses()
  const overrides = loadOverrides()
  const deleted = new Set(loadDeleted())
  const map = new Map<string, Process>()
  for (const p of base) {
    if (!deleted.has(p.cnj)) map.set(p.cnj, p)
  }
  for (const [cnj, p] of Object.entries(overrides)) {
    if (!deleted.has(cnj)) map.set(cnj, p)
  }
  return Array.from(map.values())
}

export async function upsertProcess(p: Process): Promise<void> {
  const overrides = loadOverrides()
  overrides[p.cnj] = p
  saveOverrides(overrides)
  const del = loadDeleted().filter((x) => x !== p.cnj)
  saveDeleted(del)
}

export async function getLastSeenDate(cnj: string): Promise<string | null> {
  if (typeof window === 'undefined') return null
  return safeParse<string | null>(localStorage.getItem(seenKey(cnj)), null)
}

export async function markAllMovementsSeen(cnj: string, movements: Movement[]): Promise<void> {
  if (typeof window === 'undefined') return
  const dates = movements
    .map((m) => m.date || m.data || '')
    .filter(Boolean) as string[]
  const max = dates.sort().slice(-1)[0] || null
  if (max) localStorage.setItem(seenKey(cnj), JSON.stringify(max))
}

export function countNewMovementsSince(cnj: string, movements: Movement[], lastSeen: string | null): number {
  if (!lastSeen) return movements.length
  return movements.filter((m) => (m.date || m.data || '') > lastSeen).length
}

export async function listComments(cnj: string): Promise<Comment[]> {
  if (typeof window === 'undefined') return []
  return safeParse<Comment[]>(localStorage.getItem(commentsKey(cnj)), [])
}

export async function addComment(cnj: string, author: string, text: string): Promise<void> {
  if (typeof window === 'undefined') return
  const list = await listComments(cnj)
  list.push({ id: `${Date.now()}`, cnj, author, text, createdAt: new Date().toISOString() })
  localStorage.setItem(commentsKey(cnj), JSON.stringify(list))
}

export async function listAttachments(cnj: string): Promise<Attachment[]> {
  if (typeof window === 'undefined') return []
  return safeParse<Attachment[]>(localStorage.getItem(attachKey(cnj)), [])
}

export async function addAttachment(cnj: string, title: string, url: string): Promise<void> {
  if (typeof window === 'undefined') return
  const list = await listAttachments(cnj)
  list.push({ id: `${Date.now()}`, cnj, title, url, createdAt: new Date().toISOString() })
  localStorage.setItem(attachKey(cnj), JSON.stringify(list))
}
