"use client"
import * as React from 'react'
import { AgendaForm } from '../../../components/agenda/AgendaForm'
import type { AgendaEvent } from '../../../components/agenda/types'
import { upsertEvent } from '../../../lib/agenda-store'

export default function AgendaNovoPage() {
  async function onSubmit(e: AgendaEvent) {
    await upsertEvent(e)
  }
  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Novo compromisso</h1>
      <AgendaForm onSubmit={onSubmit} />
    </main>
  )
}
