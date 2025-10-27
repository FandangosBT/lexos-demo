"use client"
import * as React from 'react'
import { useParams } from 'next/navigation'
import { AgendaForm } from '../../../../components/agenda/AgendaForm'
import type { AgendaEvent } from '../../../../components/agenda/types'
import { addNotification } from '../../../../lib/notify-store'
import { getEvent, upsertEvent, deleteEvent } from '../../../../lib/agenda-store'

export default function AgendaEditarPage() {
  const params = useParams<{ id: string }>()
  const id = decodeURIComponent(params.id)
  const [initial, setInitial] = React.useState<Partial<AgendaEvent> | null>(null)

  React.useEffect(() => {
    getEvent(id).then((e)=> setInitial(e || { id, title: '', dateStart: new Date().toISOString(), dateEnd: new Date(Date.now()+3600000).toISOString(), type: 'reunião', status: 'previsto', owner: 'Admin' }))
  }, [id])

  async function onSubmit(e: AgendaEvent) { await upsertEvent(e) }

  if (!initial) return <main className="p-6">Carregando...</main>

  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Editar compromisso</h1>
      <div className="flex gap-2">
        <button
          className="rounded border px-3 py-2 text-sm"
          onClick={async () => {
            const ev = initial as AgendaEvent
            const start = new Date(ev.dateStart || new Date()).toLocaleString('pt-BR')
            await addNotification({
              cnj: ev.related?.cnj || '—',
              channel: 'web',
              status: 'novo',
              title: `Lembrete: ${ev.title || 'Compromisso'}`,
              message: `${ev.owner || ''} • ${start} — ${ev.location || 'sem local'}`,
            })
            alert('Lembrete gerado (mock) em Notificações')
          }}
        >
          Gerar lembrete agora
        </button>
      </div>
      <div className="flex gap-2">
        <button
          className="rounded border px-3 py-2 text-sm"
          onClick={async () => { await deleteEvent(id); history.back() }}
        >
          Remover
        </button>
      </div>
      <AgendaForm initial={initial} onSubmit={onSubmit} />
    </main>
  )
}
