"use client"
import * as React from 'react'
import { AgendaEvent } from './types'
import { useRouter } from 'next/navigation'

export function AgendaForm({ initial, onSubmit }: { initial?: Partial<AgendaEvent>; onSubmit: (e: AgendaEvent) => Promise<void> | void }) {
  const router = useRouter()
  const [form, setForm] = React.useState<AgendaEvent>({
    id: initial?.id || `ev${Date.now()}`,
    title: initial?.title || '',
    dateStart: initial?.dateStart || new Date().toISOString(),
    dateEnd: initial?.dateEnd || new Date(new Date().getTime() + 60*60*1000).toISOString(),
    type: (initial?.type as any) || 'reunião',
    location: initial?.location || '',
    owner: initial?.owner || 'Admin',
    attendees: initial?.attendees || [],
    related: initial?.related || {},
    status: (initial?.status as any) || 'previsto',
    notes: initial?.notes || '',
    reminders: initial?.reminders || [60, 15],
  })

  function set<K extends keyof AgendaEvent>(k: K, v: AgendaEvent[K]) { setForm((f) => ({ ...f, [k]: v })) }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return alert('Informe um título')
    await onSubmit(form)
    router.push('/agenda')
  }

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-3">
      <div className="sm:col-span-2">
        <label className="text-sm">Título</label>
        <input className="w-full rounded border px-3 py-2" value={form.title} onChange={(e)=>set('title', e.target.value)} />
      </div>
      <div>
        <label className="text-sm">Início</label>
        <input type="datetime-local" className="w-full rounded border px-3 py-2" value={form.dateStart.slice(0,16)} onChange={(e)=>set('dateStart', new Date(e.target.value).toISOString())} />
      </div>
      <div>
        <label className="text-sm">Fim</label>
        <input type="datetime-local" className="w-full rounded border px-3 py-2" value={form.dateEnd.slice(0,16)} onChange={(e)=>set('dateEnd', new Date(e.target.value).toISOString())} />
      </div>
      <div>
        <label className="text-sm">Tipo</label>
        <select className="w-full rounded border px-3 py-2" value={form.type} onChange={(e)=>set('type', e.target.value as any)}>
          <option value="audiência">Audiência</option>
          <option value="reunião">Reunião</option>
          <option value="prazo">Prazo</option>
          <option value="tarefa">Tarefa</option>
          <option value="outro">Outro</option>
        </select>
      </div>
      <div>
        <label className="text-sm">Status</label>
        <select className="w-full rounded border px-3 py-2" value={form.status} onChange={(e)=>set('status', e.target.value as any)}>
          <option value="previsto">Previsto</option>
          <option value="confirmado">Confirmado</option>
          <option value="concluído">Concluído</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm">Local</label>
        <input className="w-full rounded border px-3 py-2" value={form.location||''} onChange={(e)=>set('location', e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm">Notas</label>
        <textarea className="w-full rounded border px-3 py-2" value={form.notes||''} onChange={(e)=>set('notes', e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <button className="rounded bg-gray-900 text-white px-4 py-2">Salvar</button>
      </div>
    </form>
  )
}

