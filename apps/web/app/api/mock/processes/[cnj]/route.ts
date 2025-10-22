import { NextResponse } from 'next/server'
import processes from '../../../../../mocks/processes.json'
import clients from '../../../../../mocks/clients.json'
import movements from '../../../../../mocks/movements.json'

export const revalidate = 0

export async function GET(
  _req: Request,
  { params }: { params: { cnj: string } }
) {
  const cnj = decodeURIComponent(params.cnj)
  const proc = (processes as any[]).find((p) => p.cnj === cnj)
  if (!proc) return NextResponse.json({ error: 'Processo não encontrado' }, { status: 404 })
  const cliente = (clients as any[]).find((c) => c.id === proc.cliente_id) || null
  const movs = (movements as any[]).filter((m) => m.process_id === cnj)
  return NextResponse.json({ process: proc, cliente, movements: movs })
}

