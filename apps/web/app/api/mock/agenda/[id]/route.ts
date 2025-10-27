import { NextResponse } from 'next/server'
import data from '../../../../../mocks/agenda.json'

export const revalidate = 0

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const id = decodeURIComponent(params.id)
  const items = data as any[]
  const found = items.find((e) => String(e.id) === id)
  if (!found) return NextResponse.json({ error: 'Evento não encontrado' }, { status: 404 })
  return NextResponse.json(found)
}

