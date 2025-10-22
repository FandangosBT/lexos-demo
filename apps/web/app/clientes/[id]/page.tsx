"use client"
import * as React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getClientById, type Client } from '../../../lib/mock-store'

type Proc = { cnj: string; cliente_id: string; responsavel: string; area?: string; status: string }

export default function ClienteDetalhePage() {
  const params = useParams<{ id: string }>()
  const id = decodeURIComponent(params.id)
  const [cliente, setCliente] = React.useState<Client | null>(null)
  const [procs, setProcs] = React.useState<Proc[]>([])
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    getClientById(id).then((c) => setCliente(c || null)).catch((e)=>setError(String(e)))
    fetch('/api/mock/processes').then((r)=>r.json()).then((d: Proc[]) => {
      setProcs(d.filter((p) => p.cliente_id === id))
    }).catch(()=>{})
  }, [id])

  if (error) return <main className="p-6">Erro: {error}</main>
  if (!cliente) return <main className="p-6">Carregando...</main>

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{cliente.nome}</h1>
        <Link className="underline" href={`/clientes/${cliente.id}/editar`}>Editar</Link>
      </div>
      <section className="card p-4">
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <p><span className="muted">Tipo:</span> {cliente.tipo}</p>
          <p><span className="muted">Documento:</span> {cliente.documento}</p>
          {cliente.email && <p><span className="muted">E-mail:</span> {cliente.email}</p>}
          {cliente.telefone && <p><span className="muted">Telefone:</span> {cliente.telefone}</p>}
          {cliente.area && <p><span className="muted">Área:</span> {cliente.area}</p>}
          {cliente.responsavel && <p><span className="muted">Responsável:</span> {cliente.responsavel}</p>}
        </div>
      </section>

      <section className="card p-4">
        <h2 className="font-medium mb-2">Processos relacionados</h2>
        {procs.length ? (
          <ul className="text-sm list-disc list-inside">
            {procs.map((p) => (
              <li key={p.cnj}>
                <Link className="underline" href={`/processos/${encodeURIComponent(p.cnj)}`}>{p.cnj}</Link>
                {p.area ? ` • ${p.area}` : ''} • {p.responsavel} • {p.status}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm muted">Sem processos relacionados.</p>
        )}
      </section>
    </main>
  )
}

