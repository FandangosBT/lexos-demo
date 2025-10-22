"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { maskCnj, isValidCnj } from '../../../lib/cnj'
import { upsertProcess, type Process, type ProcessStatus } from '../../../lib/process-store'

type Client = { id: string; nome: string }
type User = { id: string; name: string }

export default function NovoProcessoPage() {
  const router = useRouter()
  const [cnj, setCnj] = React.useState('')
  const [clienteId, setClienteId] = React.useState('')
  const [responsavel, setResponsavel] = React.useState('')
  const [area, setArea] = React.useState('Cível')
  const [status, setStatus] = React.useState<ProcessStatus>('Em andamento')
  const [clients, setClients] = React.useState<Client[]>([])
  const [users, setUsers] = React.useState<User[]>([])
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    fetch('/api/mock/clients').then((r)=>r.json()).then((d)=>setClients(d))
    fetch('/api/mock/users').then((r)=>r.json()).then((d)=>setUsers(d))
  }, [])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const valid = isValidCnj(cnj)
    if (!valid) {
      setError('CNJ inválido. Use 0000000-00.0000.0.00.0000')
      return
    }
    if (!clienteId || !responsavel) {
      setError('Selecione Cliente e Responsável')
      return
    }
    setLoading(true)
    const p: Process = { cnj, cliente_id: clienteId, responsavel, area, status }
    upsertProcess(p).then(() => {
      router.push(`/processos/${encodeURIComponent(cnj)}`)
    }).catch((e) => setError(String(e))).finally(() => setLoading(false))
  }

  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Novo Processo</h1>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm">CNJ</label>
          <input className="w-full rounded border px-3 py-2" value={cnj} onChange={(e)=>setCnj(maskCnj(e.target.value))} placeholder="0000000-00.0000.0.00.0000" />
        </div>
        <div>
          <label className="text-sm">Cliente</label>
          <select className="w-full rounded border px-3 py-2" value={clienteId} onChange={(e)=>setClienteId(e.target.value)}>
            <option value="">Selecione...</option>
            {clients.map((c)=> <option key={c.id} value={c.id}>{c.nome}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm">Responsável</label>
          <select className="w-full rounded border px-3 py-2" value={responsavel} onChange={(e)=>setResponsavel(e.target.value)}>
            <option value="">Selecione...</option>
            {users.map((u)=> <option key={u.id} value={u.name}>{u.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm">Área</label>
          <input className="w-full rounded border px-3 py-2" value={area} onChange={(e)=>setArea(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Status</label>
          <select className="w-full rounded border px-3 py-2" value={status} onChange={(e)=>setStatus(e.target.value as ProcessStatus)}>
            <option value="Em andamento">Em andamento</option>
            <option value="Encerrado">Encerrado</option>
            <option value="Aguardando movimentação">Aguardando movimentação</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <button disabled={loading} className="rounded bg-gray-900 text-white px-4 py-2">{loading ? 'Salvando...' : 'Salvar'}</button>
        </div>
      </form>
    </main>
  )
}
