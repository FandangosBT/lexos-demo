"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getProcessesMerged, type Process, type ProcessStatus } from '../../lib/process-store'
import { DataAccessBadge } from '../../components/ui/data-badge'

function StatusBadge({ status }: { status: ProcessStatus }) {
  const map: Record<ProcessStatus, string> = {
    'Em andamento': 'bg-blue-100 text-blue-800',
    'Encerrado': 'bg-green-100 text-green-800',
    'Aguardando movimentação': 'bg-yellow-100 text-yellow-800',
  }
  return (
    <span className={`text-xs px-2 py-1 rounded ${map[status]}`}>{status}</span>
  )
}

export default function ProcessosPage() {
  const [data, setData] = useState<Process[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getProcessesMerged()
      .then((d) => setData(d))
      .catch((e) => setError(String(e)))
  }, [])

  return (
    <main>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold">Processos (mock)</h1>
          <DataAccessBadge />
        </div>
        <Link href="/processos/novo" className="underline">Novo Processo</Link>
      </div>
      {error && <p className="text-sm text-red-700">Erro ao carregar processos: {error}</p>}
      <div className="space-y-3">
        {data.map((p) => (
          <Link key={p.cnj} href={`/processos/${encodeURIComponent(p.cnj)}`}>
            <div className="rounded-lg border bg-white p-4 shadow-sm hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-medium">{p.cnj}</h2>
                  <p className="text-sm text-gray-600">Resp.: {p.responsavel} {p.area ? `• ${p.area}` : ''}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
