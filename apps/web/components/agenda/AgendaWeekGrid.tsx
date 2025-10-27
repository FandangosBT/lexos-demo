"use client"
import * as React from 'react'
import { AgendaEvent, addDays, startOfWeek, sameDay, formatHour } from './types'
import { EventCard } from './EventCard'

const HOURS = Array.from({ length: 12 }, (_, i) => 8 + i) // 08..19

export function AgendaWeekGrid({ date, events }: { date: Date; events: AgendaEvent[] }) {
  const start = startOfWeek(date)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))

  function eventsOf(day: Date, hour: number) {
    return events.filter((ev) => {
      const s = new Date(ev.dateStart)
      return sameDay(day, s) && s.getHours() === hour
    })
  }

  function focusCell(hour: number, dayIdx: number) {
    const el = document.querySelector(`[data-cell="${hour}-${dayIdx}"]`) as HTMLElement | null
    if (el) el.focus()
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="grid" style={{ gridTemplateColumns: `100px repeat(7, minmax(140px, 1fr))` }}>
        <div />
        {days.map((d, i) => (
          <div key={i} className="p-2 text-sm font-medium text-center">
            {d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}
          </div>
        ))}
        {HOURS.map((h) => (
          <React.Fragment key={h}>
            <div className="p-2 text-xs text-right pr-3 text-gray-500 border-t">{String(h).padStart(2, '0')}:00</div>
            {days.map((d, i) => (
              <div
                key={i}
                className="p-1 border-t border-l min-h-[56px] align-top focus:outline-none focus:ring-2 focus:ring-gray-400"
                tabIndex={0}
                data-cell={`${h}-${i}`}
                data-first-id={eventsOf(d, h)[0]?.id || ''}
                role="gridcell"
                aria-label={`Hora ${String(h).padStart(2, '0')}:00 do dia ${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}`}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp') { e.preventDefault(); focusCell(h - 1 < HOURS[0] ? HOURS[0] : h - 1, i) }
                  if (e.key === 'ArrowDown') { e.preventDefault(); focusCell(h + 1 > HOURS[HOURS.length - 1] ? HOURS[HOURS.length - 1] : h + 1, i) }
                  if (e.key === 'ArrowLeft') { e.preventDefault(); focusCell(h, i - 1 < 0 ? 0 : i - 1) }
                  if (e.key === 'ArrowRight') { e.preventDefault(); focusCell(h, i + 1 > 6 ? 6 : i + 1) }
                  if (e.key === 'Enter') {
                    const id = (e.currentTarget.getAttribute('data-first-id') || '').trim()
                    if (id) window.location.href = `/agenda/${encodeURIComponent(id)}/editar`
                  }
                }}
              >
                <div className="space-y-1">
                  {eventsOf(d, h).map((ev) => (
                    <EventCard key={ev.id} ev={ev} compact />
                  ))}
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
