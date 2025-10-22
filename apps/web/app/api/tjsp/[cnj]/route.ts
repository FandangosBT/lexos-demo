import { NextResponse } from 'next/server'

export const revalidate = 0

export async function GET(
  _req: Request,
  { params }: { params: { cnj: string } }
) {
  const cnj = decodeURIComponent(params.cnj)

  // DEMO MODE (default): se não houver SCRAPER_API_URL, retorna CAPTCHA/fallback
  const base = (process.env.SCRAPER_API_URL || '').trim()
  if (!base) {
    return NextResponse.json({
      captcha_required: true,
      message: 'Demo: scraper desativado neste ambiente. Use o botão “Ver exemplo”.',
      sampleCnj: process.env.NEXT_PUBLIC_DEMO_CNJ_SAMPLE || cnj,
      duration_ms: 0,
    })
  }

  try {
    const resp = await fetch(`${base.replace(/\/$/, '')}/tjsp/${encodeURIComponent(cnj)}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    const data = await resp.json()
    return NextResponse.json(data, { status: resp.status })
  } catch (err: any) {
    // Em demo, degrade para CAPTCHA para manter fluxo de apresentação
    return NextResponse.json({
      captcha_required: true,
      message: 'Não foi possível consultar o TJSP neste ambiente. Use “Ver exemplo”.',
      sampleCnj: process.env.NEXT_PUBLIC_DEMO_CNJ_SAMPLE || cnj,
    })
  }
}
