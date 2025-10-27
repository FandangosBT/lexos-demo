"use client"
import * as React from 'react'
import { AgendaDayList } from '../../../components/agenda/AgendaDayList'
import type { AgendaEvent } from '../../../components/agenda/types'
import { getAgendaMerged } from '../../../lib/agenda-store'
import { Skeleton } from '../../../components/ui/skeleton'

export default function AgendaDiaPage() {
  const [date] = React.useState(new Date())
  const [events, setEvents] = React.useState<AgendaEvent[] | null>(null)

  React.useEffect(() => {
    getAgendaMerged().then(setEvents).catch(() => setEvents([]))
  }, [])

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-semibold">Agenda — {date.toLocaleDateString('pt-BR')}</h1>
      <section className="card p-4">
        {events === null ? (
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <AgendaDayList date={date} events={events} />
        )}
      </section>
    </main>
  )
}
