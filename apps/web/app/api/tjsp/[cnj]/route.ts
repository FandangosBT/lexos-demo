import { NextResponse } from 'next/server'

export const revalidate = 0

export async function GET(
  _req: Request,
  { params }: { params: { cnj: string } }
) {
  const base = process.env.SCRAPER_API_URL || 'http://localhost:4001'
  const cnj = decodeURIComponent(params.cnj)
  try {
    const resp = await fetch(`${base.replace(/\/$/, '')}/tjsp/${encodeURIComponent(cnj)}`, {
      // 30s timeout via AbortController if needed in the future
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    })
    const data = await resp.json()
    return NextResponse.json(data, { status: resp.status })
  } catch (err: any) {
    return NextResponse.json({ error: 'Erro ao consultar serviço TJSP', detail: String(err) }, { status: 500 })
  }
}

