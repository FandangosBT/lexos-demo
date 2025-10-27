"use client"
import * as React from 'react'
import { AgendaEvent, sameDay } from './types'
import { EventCard } from './EventCard'

export function AgendaDayList({ date, events }: { date: Date; events: AgendaEvent[] }) {
  const list = events
    .filter((ev) => sameDay(new Date(ev.dateStart), date))
    .sort((a, b) => +new Date(a.dateStart) - +new Date(b.dateStart))
  return (
    <div className="space-y-2">
      {list.length === 0 && <p className="text-sm text-gray-600">Sem eventos para este dia.</p>}
      {list.map((ev) => <EventCard key={ev.id} ev={ev} />)}
    </div>
  )
}

