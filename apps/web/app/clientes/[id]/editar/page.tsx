"use client"
import * as React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getClientById, upsertClient, type Client } from '../../../../lib/mock-store'

export default function EditarClientePage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const [form, setForm] = React.useState<Client | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const id = decodeURIComponent(params.id)
    getClientById(id).then((c) => setForm(c || null)).catch((e) => setError(String(e)))
  }, [params.id])

  function onChange<K extends keyof Client>(key: K, value: Client[K]) {
    if (!form) return
    setForm({ ...form, [key]: value })
  }
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    await upsertClient(form)
    router.push(`/clientes/${encodeURIComponent(form.id)}`)
  }

  if (error) return <main className="p-6">Erro: {error}</main>
  if (!form) return <main className="p-6">Carregando...</main>

  return (
    <main className="max-w-2xl card p-6 mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Editar Cliente</h1>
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
          <button className="rounded bg-gray-900 text-white px-4 py-2">Salvar alterações</button>
        </div>
      </form>
    </main>
  )
}

