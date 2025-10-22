"use client"
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '../../../components/ui/button'
import { useAuth } from '../../../contexts/auth'
import { DataAccessBadge } from '../../../components/ui/data-badge'
import {
  listComments,
  addComment,
  listAttachments,
  addAttachment,
  getLastSeenDate,
  markAllMovementsSeen,
  countNewMovementsSince,
  type Movement,
} from '../../../lib/process-store'

type Movimento = { data: string; descricao: string }
type Parte = { nome: string; tipo: string }
type Processo = { cnj: string; cliente_id: string; responsavel: string; area?: string; status: string }
type DataResp = { process: Processo; cliente?: { id: string; nome: string }; movements: Movimento[] }

export default function ProcessoDetalhePage() {
  const params = useParams<{ cnj: string }>()
  const cnj = decodeURIComponent(params.cnj)
  const [processo, setProcesso] = useState<DataResp | null>(null)
  const [tab, setTab] = useState<'dados' | 'mov' | 'partes' | 'coment' | 'anexos'>('dados')
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()
  const [comments, setComments] = useState<Array<{ id: string; author: string; text: string; createdAt: string }>>([])
  const [attachments, setAttachments] = useState<Array<{ id: string; title: string; url: string; createdAt: string }>>([])
  const [lastSeen, setLastSeen] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/mock/processes/${encodeURIComponent(cnj)}`)
      .then((r) => r.json())
      .then(async (d) => {
        setProcesso(d)
        setComments(await listComments(cnj))
        setAttachments(await listAttachments(cnj))
        setLastSeen(await getLastSeenDate(cnj))
      })
      .catch((e) => setError(String(e)))
  }, [cnj])

  // Hooks must not be called conditionally; compute newCount before any early return
  const newCount = useMemo(
    () => (processo ? countNewMovementsSince(cnj, processo.movements as Movement[], lastSeen) : 0),
    [processo, lastSeen, cnj]
  )

  if (error) {
    return (
      <main>
        <p className="text-red-700">Erro ao carregar processo: {error}</p>
        <Link href="/processos"><Button className="mt-4">Voltar</Button></Link>
      </main>
    )
  }

  if (!processo) {
    return (
      <main>
        <p className="text-gray-600">Carregando...</p>
        <Link href="/processos"><Button className="mt-4">Voltar</Button></Link>
      </main>
    )
  }

  async function onAddComment(formData: FormData) {
    const text = String(formData.get('text') || '').trim()
    if (!text) return
    await addComment(cnj, user?.name || 'Anônimo', text)
    setComments(await listComments(cnj))
  }

  async function onAddAttachment(formData: FormData) {
    const title = String(formData.get('title') || '').trim()
    const url = String(formData.get('url') || '').trim()
    if (!title || !url) return
    await addAttachment(cnj, title, url)
    setAttachments(await listAttachments(cnj))
  }

  async function markSeen() {
    if (!processo) return
    await markAllMovementsSeen(cnj, processo.movements as Movement[])
    setLastSeen(await getLastSeenDate(cnj))
  }

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold">{processo.process.cnj}</h1>
          <DataAccessBadge />
        </div>
        <Link href="/processos"><Button variant="secondary">Voltar</Button></Link>
      </div>

      <div className="flex gap-2">
        <Button variant={tab === 'dados' ? 'default' : 'secondary'} onClick={() => setTab('dados')}>Dados</Button>
        <Button variant={tab === 'mov' ? 'default' : 'secondary'} onClick={() => setTab('mov')}>Movimentações {newCount ? `(+${newCount})` : ''}</Button>
        <Button variant={tab === 'partes' ? 'default' : 'secondary'} onClick={() => setTab('partes')}>Partes</Button>
        <Button variant={tab === 'coment' ? 'default' : 'secondary'} onClick={() => setTab('coment')}>Comentários</Button>
        <Button variant={tab === 'anexos' ? 'default' : 'secondary'} onClick={() => setTab('anexos')}>Anexos</Button>
      </div>

      {tab === 'dados' ? (
        <section className="rounded-lg border bg-white p-4">
          <p><span className="text-gray-600">Cliente:</span> <Link className="underline" href={`/clientes/${processo.cliente?.id || processo.process.cliente_id}`}>{processo.cliente?.nome || processo.process.cliente_id}</Link></p>
          <p><span className="text-gray-600">Responsável:</span> {processo.process.responsavel}</p>
          {processo.process.area && <p><span className="text-gray-600">Área:</span> {processo.process.area}</p>}
          <p><span className="text-gray-600">Status:</span> {processo.process.status}</p>
        </section>
      ) : tab === 'mov' ? (
        <section className="rounded-lg border bg-white p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">Timeline de movimentações</h3>
            <Button variant="secondary" onClick={markSeen}>Marcar como lidas</Button>
          </div>
          <ul className="space-y-2 timeline">
            {processo.movements.map((m, i) => {
              const dt = (m as any).data || (m as any).date
              const isNew = lastSeen ? (dt || '') > lastSeen : true
              return (
                <li key={i} className="border-b last:border-b-0 pb-2 timeline-item">
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-500">{dt ? new Date(dt).toLocaleDateString('pt-BR') : ''}</p>
                    {isNew && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">novo</span>}
                  </div>
                  <p>{(m as any).descricao || (m as any).description}</p>
                </li>
              )
            })}
          </ul>
        </section>
      ) : (
        tab === 'partes' ? (
          <section className="rounded-lg border bg-white p-4">
            <p className="text-gray-600 text-sm">Partes não disponíveis no mock. (Opcional)</p>
          </section>
        ) : tab === 'coment' ? (
          <section className="rounded-lg border bg-white p-4 space-y-3">
            <h3 className="font-medium">Comentários</h3>
            <ul className="space-y-2">
              {comments.map((c) => (
                <li key={c.id} className="border-b last:border-b-0 pb-2">
                  <p className="text-sm text-gray-600">{new Date(c.createdAt).toLocaleString('pt-BR')} — {c.author}</p>
                  <p>{c.text}</p>
                </li>
              ))}
              {!comments.length && <p className="text-sm text-gray-600">Sem comentários.</p>}
            </ul>
            <form action={onAddComment} className="flex gap-2">
              <input name="text" className="flex-1 rounded border px-3 py-2" placeholder="Adicionar comentário" />
              <Button type="submit">Enviar</Button>
            </form>
          </section>
        ) : (
          <section className="rounded-lg border bg-white p-4 space-y-3">
            <h3 className="font-medium">Anexos</h3>
            <ul className="space-y-2">
              {attachments.map((a) => (
                <li key={a.id} className="flex items-center justify-between">
                  <div>
                    <p>{a.title}</p>
                    <a className="text-sm underline" href={a.url} target="_blank" rel="noreferrer">{a.url}</a>
                  </div>
                  <span className="text-xs text-gray-500">{new Date(a.createdAt).toLocaleString('pt-BR')}</span>
                </li>
              ))}
              {!attachments.length && <p className="text-sm text-gray-600">Sem anexos.</p>}
            </ul>
            <form action={onAddAttachment} className="grid sm:grid-cols-2 gap-2">
              <input name="title" className="rounded border px-3 py-2" placeholder="Título" />
              <input name="url" className="rounded border px-3 py-2" placeholder="Link (URL)" />
              <div className="sm:col-span-2">
                <Button type="submit">Adicionar</Button>
              </div>
            </form>
          </section>
        )
      )}
    </main>
  )
}
