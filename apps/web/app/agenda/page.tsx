"use client"
import * as React from 'react'
import { AgendaWeekGrid } from '../../components/agenda/AgendaWeekGrid'
import { AgendaFilters } from '../../components/agenda/AgendaFilters'
import { MiniMonthPicker } from '../../components/agenda/MiniMonthPicker'
import type { AgendaEvent } from '../../components/agenda/types'
import { getAgendaMerged } from '../../lib/agenda-store'
import { addNotification } from '../../lib/notify-store'
import { Skeleton } from '../../components/ui/skeleton'

export default function AgendaWeekPage() {
  const [date, setDate] = React.useState(new Date())
  const [events, setEvents] = React.useState<AgendaEvent[] | null>(null)
  const [pending, setPending] = React.useState<AgendaEvent[]>([])
  const [q, setQ] = React.useState('')

  React.useEffect(() => {
    getAgendaMerged().then((evs) => {
      setEvents(evs)
      // Calcula lembretes pendentes: próximos 30 minutos
      const now = Date.now()
      const windowMin = 30
      const pend = evs.filter((ev) => {
        if (!ev.reminders || !ev.reminders.length) return false
        const startMs = new Date(ev.dateStart).getTime()
        const diffMin = (startMs - now) / 60000
        return diffMin >= 0 && diffMin <= windowMin
      })
      setPending(pend)
    }).catch(() => setEvents([]))
  }, [])

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Agenda — Semana</h1>
        <MiniMonthPicker date={date} onChange={setDate} />
      </div>
      <AgendaFilters date={date} onChange={setDate} q={q} onSearch={setQ} />
      {pending.length > 0 && (
        <div className="no-print rounded border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-900">
          Existem {pending.length} lembrete(s) pendente(s) nas próximas 2–30 min.
          <button
            className="ml-3 rounded border px-2 py-1"
            onClick={async () => {
              for (const ev of pending) {
                const start = new Date(ev.dateStart).toLocaleString('pt-BR')
                await addNotification({
                  cnj: ev.related?.cnj || '—',
                  channel: 'web',
                  status: 'novo',
                  title: `Lembrete: ${ev.title}`,
                  message: `${ev.owner || ''} • ${start} — ${ev.location || 'sem local'}`,
                })
              }
              alert('Lembretes gerados (mock) em Notificações')
              setPending([])
            }}
          >
            Gerar lembretes pendentes
          </button>
        </div>
      )}
      <section className="card p-2">
        {events === null ? (
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : (
          <AgendaWeekGrid
            date={date}
            events={events.filter((e)=>{
              if (!q.trim()) return true
              const s = q.toLowerCase()
              return (e.title||'').toLowerCase().includes(s) || (e.location||'').toLowerCase().includes(s)
            })}
          />
        )}
      </section>
    </main>
  )
}
