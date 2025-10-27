import { NextResponse } from 'next/server'
import data from '../../../../mocks/agenda.json'

export const revalidate = 0

export async function GET(req: Request) {
  const url = new URL(req.url)
  const from = url.searchParams.get('from')
  const to = url.searchParams.get('to')
  const owner = url.searchParams.get('owner')?.toLowerCase()
  const type = url.searchParams.get('type')?.toLowerCase()
  const q = url.searchParams.get('q')?.toLowerCase()

  let items = (data as any[]).slice()

  if (from) items = items.filter((e) => new Date(e.dateEnd).getTime() >= new Date(from).getTime())
  if (to) items = items.filter((e) => new Date(e.dateStart).getTime() <= new Date(to).getTime())
  if (owner) items = items.filter((e) => String(e.owner || '').toLowerCase().includes(owner))
  if (type) items = items.filter((e) => String(e.type || '').toLowerCase() === type)
  if (q) {
    items = items.filter((e) =>
      String(e.title || '').toLowerCase().includes(q) ||
      String(e.location || '').toLowerCase().includes(q) ||
      String(e.notes || '').toLowerCase().includes(q)
    )
  }

  return NextResponse.json(items)
}

