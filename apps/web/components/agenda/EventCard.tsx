"use client"
import * as React from 'react'
import Link from 'next/link'
import { AgendaEvent, formatHour } from './types'

export function EventCard({ ev, compact = false }: { ev: AgendaEvent; compact?: boolean }) {
  const color =
    ev.type === 'audiência' ? 'bg-red-100 text-red-800' :
    ev.type === 'reunião' ? 'bg-blue-100 text-blue-800' :
    ev.type === 'prazo' ? 'bg-yellow-100 text-yellow-800' :
    ev.type === 'tarefa' ? 'bg-green-100 text-green-800' :
    'bg-gray-100 text-gray-800'
  const aria = `${ev.type}: ${ev.title}. Início ${new Date(ev.dateStart).toLocaleString('pt-BR')}, fim ${new Date(ev.dateEnd).toLocaleTimeString('pt-BR')}. ${ev.location ? 'Local: '+ev.location : ''}`
  return (
    <div className={`rounded border border-gray-200 p-2 text-sm ${compact ? '' : 'shadow-sm'} bg-white`} title={ev.notes || ev.title} aria-label={aria} role="group">
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-0.5 rounded ${color}`}>{ev.type}</span>
        <span className="text-xs text-gray-500">{formatHour(ev.dateStart)}–{formatHour(ev.dateEnd)}</span>
      </div>
      <div className="mt-1 font-medium truncate" title={ev.title}>{ev.title}</div>
      {ev.location && <div className="text-xs text-gray-600 truncate">{ev.location}</div>}
      {(ev.related?.cnj || ev.related?.clientId) && (
        <div className="mt-1 text-xs">
          {ev.related?.cnj && (
            <Link className="underline" href={`/processos/${encodeURIComponent(ev.related.cnj)}`}>Abrir processo</Link>
          )}
          {ev.related?.clientId && (
            <>
              {ev.related?.cnj ? ' · ' : ''}
              <Link className="underline" href={`/clientes/${encodeURIComponent(ev.related.clientId)}`}>Abrir cliente</Link>
            </>
          )}
        </div>
      )}
    </div>
  )
}
