"use client"
import * as React from 'react'
import { AgendaWeekGrid } from '../../../components/agenda/AgendaWeekGrid'
import type { AgendaEvent } from '../../../components/agenda/types'
import { getAgendaMerged } from '../../../lib/agenda-store'
import { startOfWeek, addDays } from '../../../components/agenda/types'

export default function AgendaImprimirPage() {
  const [date] = React.useState(new Date())
  const [events, setEvents] = React.useState<AgendaEvent[]>([])

  React.useEffect(() => {
    getAgendaMerged().then(setEvents).catch(() => setEvents([]))
  }, [])

  React.useEffect(() => {
    // Ativa modo apresentação para reduzir ruído visual
    document.documentElement.classList.add('presentation')
    return () => document.documentElement.classList.remove('presentation')
  }, [])

  const start = startOfWeek(date)
  const end = addDays(start, 6)
  const title = `Agenda semanal — ${start.toLocaleDateString('pt-BR')} a ${end.toLocaleDateString('pt-BR')}`

  function onPrint() { window.print() }

  return (
    <main className="space-y-4">
      <div className="no-print flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex items-center gap-2">
          <button className="rounded border px-3 py-2" onClick={() => history.back()}>Voltar</button>
          <button className="rounded bg-gray-900 text-white px-3 py-2" onClick={onPrint}>Imprimir</button>
        </div>
      </div>
      <section className="card p-2">
        <AgendaWeekGrid date={date} events={events} />
      </section>
    </main>
  )
}

