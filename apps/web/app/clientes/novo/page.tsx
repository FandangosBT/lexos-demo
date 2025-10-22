"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { upsertClient, type Client } from '../../../lib/mock-store'

export default function NovoClientePage() {
  const router = useRouter()
  const [form, setForm] = React.useState<Client>({
    id: `c${Date.now()}`,
    tipo: 'PF',
    nome: '',
    documento: '',
    email: '',
    telefone: '',
    area: '',
    responsavel: '',
  })
  const [error, setError] = React.useState<string | null>(null)

  function onChange<K extends keyof Client>(key: K, value: Client[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!form.nome || !form.documento) {
      setError('Preencha ao menos Nome e Documento.')
      return
    }
    await upsertClient(form)
    router.push('/clientes')
  }

  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Novo Cliente</h1>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm">Nome</label>
          <input className="w-full rounded border px-3 py-2" value={form.nome} onChange={(e)=>onChange('nome', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Tipo</label>
          <select className="w-full rounded border px-3 py-2" value={form.tipo} onChange={(e)=>onChange('tipo', e.target.value as any)}>
            <option value="PF">PF</option>
            <option value="PJ">PJ</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Documento</label>
          <input className="w-full rounded border px-3 py-2" value={form.documento} onChange={(e)=>onChange('documento', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">E-mail</label>
          <input className="w-full rounded border px-3 py-2" value={form.email} onChange={(e)=>onChange('email', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Telefone</label>
          <input className="w-full rounded border px-3 py-2" value={form.telefone} onChange={(e)=>onChange('telefone', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Área</label>
          <input className="w-full rounded border px-3 py-2" value={form.area} onChange={(e)=>onChange('area', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Responsável</label>
          <input className="w-full rounded border px-3 py-2" value={form.responsavel} onChange={(e)=>onChange('responsavel', e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <button className="rounded bg-gray-900 text-white px-4 py-2">Salvar</button>
        </div>
      </form>
    </main>
  )
}

