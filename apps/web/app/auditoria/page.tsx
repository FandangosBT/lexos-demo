"use client"
import * as React from 'react'
import { DataAccessBadge } from '../../components/ui/data-badge'

type Row = { id: string; at: string; user: string; action: string; resource: string }

export default function AuditoriaPage() {
  const [rows, setRows] = React.useState<Row[]>([])
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    fetch('/api/mock/audit').then((r)=>r.json()).then(setRows).catch((e)=>setError(String(e)))
  }, [])

  return (
    <main className="space-y-4">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold">Auditoria</h1>
        <DataAccessBadge />
      </div>
      {error && <p className="text-sm text-red-700">Erro: {error}</p>}
      <section className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-2 px-2">Data/Hora</th>
              <th className="text-left py-2 px-2">Usuário</th>
              <th className="text-left py-2 px-2">Ação</th>
              <th className="text-left py-2 px-2">Recurso</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                <td className="py-2 px-2">{new Date(r.at).toLocaleString('pt-BR')}</td>
                <td className="py-2 px-2">{r.user}</td>
                <td className="py-2 px-2">{r.action}</td>
                <td className="py-2 px-2 font-mono">{r.resource}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td className="py-4 px-2" colSpan={4}>Sem registros</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}

