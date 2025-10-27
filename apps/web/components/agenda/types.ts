export type AgendaEvent = {
  id: string
  title: string
  dateStart: string
  dateEnd: string
  type: 'audiência' | 'reunião' | 'prazo' | 'tarefa' | 'outro'
  location?: string
  owner: string
  attendees?: string[]
  related?: { clientId?: string; cnj?: string }
  status: 'previsto' | 'confirmado' | 'concluído' | 'cancelado'
  notes?: string
  reminders?: number[]
}

export function formatHour(dateIso: string) {
  const d = new Date(dateIso)
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

export function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export function startOfWeek(date: Date) {
  const d = new Date(date)
  const day = d.getDay() || 7 // 1..7 (Mon..Sun)
  if (day !== 1) d.setDate(d.getDate() - (day - 1))
  d.setHours(0, 0, 0, 0)
  return d
}

export function addDays(date: Date, days: number) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

