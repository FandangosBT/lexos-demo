"use client"
import * as React from 'react'
import { getNotificationsMerged, markAsRead, addNotification, type Notification, type NotifyChannel } from '../../lib/notify-store'
import { DataAccessBadge } from '../../components/ui/data-badge'
import { Button } from '../../components/ui/button'

type Filter = 'todos' | 'novo' | 'lido' | 'falho'

export default function NotificacoesPage() {
  const [list, setList] = React.useState<Notification[]>([])
  const [error, setError] = React.useState<string | null>(null)
  const [filter, setFilter] = React.useState<Filter>('todos')

  // simulator
  const [cnj, setCnj] = React.useState('')
  const [channel, setChannel] = React.useState<NotifyChannel>('web')
  const [kind, setKind] = React.useState('Nova movimentação')
  const [msg, setMsg] = React.useState('Mensagem de demonstração')

  async function refresh() {
    try {
      const data = await getNotificationsMerged()
      setList(data.slice().reverse())
    } catch (e: any) {
      setError(String(e))
    }
  }

  React.useEffect(() => { refresh() }, [])

  const filtered = React.useMemo(() => {
    return list.filter((n) => (filter === 'todos' ? true : n.status === filter))
  }, [list, filter])

  async function doMarkRead(id: string) {
    await markAsRead(id)
    await refresh()
  }

  async function simulate() {
    const title = kind
    const message = msg || '—'
    await addNotification({ cnj: cnj || '0000000-00.0000.0.00.0000', channel, status: 'novo', title, message })
    await refresh()
  }

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold">Notificações</h1>
          <DataAccessBadge />
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded border px-3 py-2 text-sm" value={filter} onChange={(e)=>setFilter(e.target.value as Filter)}>
            <option value="todos">Todos</option>
            <option value="novo">Novos</option>
            <option value="lido">Lidos</option>
            <option value="falho">Falhos</option>
          </select>
          <Button variant="secondary" onClick={refresh}>Atualizar</Button>
        </div>
      </div>

      <section className="card p-4 space-y-3">
        <h2 className="font-medium">Simulador de alerta</h2>
        <div className="grid sm:grid-cols-4 gap-2">
          <input className="rounded border px-3 py-2" placeholder="CNJ (opcional)" value={cnj} onChange={(e)=>setCnj(e.target.value)} />
          <select className="rounded border px-3 py-2" value={kind} onChange={(e)=>setKind(e.target.value)}>
            <option>Nova movimentação</option>
            <option>Mudança de status</option>
            <option>Audiência marcada</option>
          </select>
          <select className="rounded border px-3 py-2" value={channel} onChange={(e)=>setChannel(e.target.value as NotifyChannel)}>
            <option value="web">Web</option>
            <option value="email">E-mail</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
          <Button onClick={simulate}>Gerar alerta</Button>
        </div>
        <input className="rounded border px-3 py-2 w-full" placeholder="Mensagem" value={msg} onChange={(e)=>setMsg(e.target.value)} />
      </section>

      {error && <p className="text-sm text-red-700">Erro: {error}</p>}

      <section className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-2 px-2">Data</th>
              <th className="text-left py-2 px-2">CNJ</th>
              <th className="text-left py-2 px-2">Título</th>
              <th className="text-left py-2 px-2">Canal</th>
              <th className="text-left py-2 px-2">Status</th>
              <th className="text-left py-2 px-2">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((n) => (
              <tr key={n.id} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                <td className="py-2 px-2">{new Date(n.createdAt).toLocaleString('pt-BR')}</td>
                <td className="py-2 px-2 font-mono">{n.cnj}</td>
                <td className="py-2 px-2">{n.title} — <span className="muted">{n.message}</span></td>
                <td className="py-2 px-2">{n.channel}</td>
                <td className="py-2 px-2">{n.status}</td>
                <td className="py-2 px-2">
                  {n.status !== 'lido' && (
                    <button onClick={() => doMarkRead(n.id)} className="underline">Marcar como lido</button>
                  )}
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr><td className="py-4 px-2" colSpan={6}>Sem notificações</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}
