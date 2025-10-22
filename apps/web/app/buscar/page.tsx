"use client"
import { useEffect, useMemo, useState } from 'react'
import { maskCnj, isValidCnj } from '../../lib/cnj'
import { Button } from '../../components/ui/button'
import { loadQueryPrefs, saveQueryPrefs, getDefaultPrefs, type QueryPrefs } from '../../lib/query-prefs'
import { loadHistory, addHistory, getCached, type HistoryItem } from '../../lib/query-history'

type Result = {
  captcha_required?: boolean
  message?: string
  sampleCnj?: string
  process?: any
  movements?: any[]
  error?: string
  note?: string
  duration_ms?: number
  cache?: boolean
}

export default function BuscarPage() {
  const [cnj, setCnj] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [fallback, setFallback] = useState<any | null>(null)
  const [prefs, setPrefs] = useState<QueryPrefs>(getDefaultPrefs())
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [fromCache, setFromCache] = useState(false)
  const demoSample = process.env.NEXT_PUBLIC_DEMO_CNJ_SAMPLE || '0000000-00.0000.0.00.0000'

  useEffect(() => {
    setPrefs(loadQueryPrefs())
    setHistory(loadHistory().slice().reverse())
  }, [])

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCnj(maskCnj(e.target.value))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    setFallback(null)
    setFromCache(false)
    if (!isValidCnj(cnj)) {
      setError('CNJ inválido. Use o formato 0000000-00.0000.0.00.0000')
      return
    }
    setLoading(true)
    try {
      // Cache reuse
      if (prefs.useCache) {
        const cached = getCached(cnj, prefs.cacheTtlMin)
        if (cached) {
          setResult({ ...(cached.data || {}), cache: true })
          setFromCache(true)
          return
        }
      }

      const label = `tjsp:${cnj}`
      console.time(label)
      const start = performance.now()
      const resp = await fetch(`/api/tjsp/${encodeURIComponent(cnj)}`)
      const data: Result = await resp.json()
      if (!resp.ok) {
        throw new Error(data?.error || 'Falha na consulta')
      }
      setResult(data)
      addHistory(cnj, data)
      setHistory(loadHistory().slice().reverse())
      const end = performance.now()
      console.log('[tjsp] status:', resp.status, 'ok:', resp.ok)
      console.log('[tjsp] tempo_ms:', Math.round(end - start))
      console.timeEnd(label)
    } catch (err: any) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }

  const retry = () => {
    setError(null)
    setResult(null)
    setFallback(null)
  }

  async function loadSample(c?: string) {
    const sample = c || result?.sampleCnj || demoSample
    try {
      const label = `mock:${sample}`
      console.time(label)
      const start = performance.now()
      const r = await fetch(`/api/mock/processes/${encodeURIComponent(sample)}`)
      const d = await r.json()
      setFallback(d)
      const end = performance.now()
      console.log('[mock] status:', r.status, 'ok:', r.ok)
      console.log('[mock] tempo_ms:', Math.round(end - start))
      console.timeEnd(label)
    } catch (e) {
      console.error('Falha ao carregar sample:', e)
    }
  }

  return (
    <main className="space-y-6">
      <h1 className="text-xl font-semibold">Buscar por CNJ (TJSP)</h1>

      <form onSubmit={onSubmit} className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="block text-sm text-gray-700">Número do processo (CNJ)</label>
          <input
            value={cnj}
            onChange={onChange}
            placeholder="0000000-00.0000.0.00.0000"
            className="mt-1 w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>
        <Button type="submit" disabled={loading}>{loading ? 'Consultando...' : 'Buscar'}</Button>
        <Button type="button" variant="secondary" onClick={() => setResult({ captcha_required: true, sampleCnj: demoSample, message: 'Simulação de CAPTCHA para demo.' })}>
          Simular CAPTCHA
        </Button>
      </form>

      {/* Preferências (mock) */}
      <section className="card p-4">
        <h2 className="font-medium mb-2">Preferências de consulta (mock)</h2>
        <div className="grid sm:grid-cols-3 gap-2">
          <label className="text-sm flex items-center gap-2">
            <input type="checkbox" checked={prefs.useCache} onChange={(e)=>{ const next={...prefs,useCache:e.target.checked}; setPrefs(next); saveQueryPrefs(next) }} />
            Usar cache local
          </label>
          <div>
            <label className="text-sm">TTL do cache (min)</label>
            <input type="number" min={1} className="w-full rounded border px-3 py-2" value={prefs.cacheTtlMin}
              onChange={(e)=>{ const next={...prefs,cacheTtlMin: Number(e.target.value||'0')}; setPrefs(next); saveQueryPrefs(next) }} />
          </div>
          <div>
            <label className="text-sm">Retries (UI)</label>
            <input type="number" min={0} max={3} className="w-full rounded border px-3 py-2" value={prefs.retries}
              onChange={(e)=>{ const next={...prefs,retries: Number(e.target.value||'0')}; setPrefs(next); saveQueryPrefs(next) }} />
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded border border-red-200 bg-red-50 p-3 text-red-800">
          <p>{error}</p>
          <Button className="mt-3" variant="secondary" onClick={retry}>Tentar novamente</Button>
        </div>
      )}

      {result && (
        <section className="rounded-lg border bg-white p-4 space-y-3">
          {result.captcha_required ? (
            <div className="text-yellow-800">
              <p>CAPTCHA detectado. Exibindo instruções de fallback.</p>
              <ul className="list-disc list-inside text-sm text-yellow-900">
                <li>Tente novamente mais tarde ou use um CNJ alternativo.</li>
                <li>Use o botão “Ver exemplo” para seguir a demo.</li>
              </ul>
              {result.sampleCnj && (
                <p className="text-sm text-gray-700">Sugestão: tente o CNJ exemplo: <code className="bg-gray-100 px-1 rounded">{result.sampleCnj}</code></p>
              )}
              {result.message && <p className="text-sm">{result.message}</p>}
              <div className="mt-3 flex gap-2">
                <Button onClick={() => loadSample(result.sampleCnj || demoSample)}>Ver exemplo</Button>
                <Button variant="secondary" onClick={retry}>Limpar</Button>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="font-medium">Resultado</h2>
              {result.note && <p className="text-sm text-gray-600">{result.note}</p>}
              {result.process ? (
                <div className="mt-2">
                  <p className="text-sm text-gray-600">CNJ: {result.process.cnj}</p>
                  <p className="text-sm text-gray-600">Tribunal: {result.process.tribunal}</p>
                  <p className="text-sm text-gray-600">Comarca: {result.process.comarca}</p>
                  <p className="text-sm text-gray-600">Vara: {result.process.vara}</p>
                  <p className="text-sm text-gray-600">Última atualização: {result.process.lastUpdate}</p>
                  <p className="text-sm text-gray-600">Tempo de resposta: {fromCache ? 'via cache' : `${result.duration_ms ?? '—'} ms`}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-600">Sem dados do processo.</p>
              )}
              <div className="mt-3">
                <h3 className="font-medium">Movimentações</h3>
                {result.movements?.length ? (
                  <ul className="list-disc list-inside text-sm text-gray-700">
                    {result.movements.map((m, i) => (
                      <li key={i}>{m.date || m.data} — {m.description || m.descricao}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-600">Sem movimentações.</p>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {fallback && (
        <section className="rounded-lg border bg-white p-4 space-y-3">
          <h2 className="font-medium">Dados de Exemplo</h2>
          <p className="text-sm text-gray-600">CNJ: {fallback.process?.cnj}</p>
          <p className="text-sm text-gray-600">Cliente: {fallback.cliente?.nome || fallback.process?.cliente_id}</p>
          <p className="text-sm text-gray-600">Responsável: {fallback.process?.responsavel}</p>
          {fallback.process?.area && <p className="text-sm text-gray-600">Área: {fallback.process?.area}</p>}
          <div className="mt-2">
            <h3 className="font-medium">Movimentações</h3>
            {fallback.movements?.length ? (
              <ul className="list-disc list-inside text-sm text-gray-700">
                {fallback.movements.map((m: any, i: number) => (
                  <li key={i}>{new Date(m.data).toLocaleDateString('pt-BR')} — {m.descricao}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-600">Sem movimentações.</p>
            )}
          </div>
        </section>
      )}

      {/* Histórico de consultas */}
      {history.length > 0 && (
        <section className="card p-4">
          <h2 className="font-medium mb-2">Histórico recente</h2>
          <ul className="text-sm space-y-1">
            {history.slice(0, 10).map((h) => (
              <li key={h.ts} className="flex items-center justify-between">
                <div>
                  <span className="font-mono">{h.cnj}</span>
                  <span className="muted ml-2">{new Date(h.ts).toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => { setCnj(h.cnj); setResult({ ...(h.data || {}), cache: true }); setFromCache(true) }}>Reusar</Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
