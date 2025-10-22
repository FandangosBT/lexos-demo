"use client"
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { getClientsMerged, type Client } from '../../lib/mock-store'
import { exportCSV } from '../../lib/csv'
import { Table, THead, TR, TH, TD } from '../../components/ui/table'
import { Button } from '../../components/ui/button'
import { DataAccessBadge } from '../../components/ui/data-badge'

type SortBy = 'nome' | 'area' | 'responsavel'

export default function ClientesPage() {
  const [base, setBase] = useState<Client[]>([])
  const [error, setError] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [area, setArea] = useState('')
  const [resp, setResp] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('nome')
  const [asc, setAsc] = useState(true)
  const [page, setPage] = useState(1)
  const pageSize = 8

  useEffect(() => {
    getClientsMerged()
      .then(setBase)
      .catch((e) => setError(String(e)))
  }, [])

  const areas = useMemo(() => Array.from(new Set(base.map((c) => c.area).filter(Boolean))) as string[], [base])
  const responsaveis = useMemo(() => Array.from(new Set(base.map((c) => c.responsavel).filter(Boolean))) as string[], [base])

  const filtered = useMemo(() => {
    let rows = base
    if (q) {
      const s = q.toLowerCase()
      rows = rows.filter((c) =>
        c.nome.toLowerCase().includes(s) || (c.documento || '').toLowerCase().includes(s)
      )
    }
    if (area) rows = rows.filter((c) => c.area === area)
    if (resp) rows = rows.filter((c) => c.responsavel === resp)
    rows = rows.slice().sort((a, b) => {
      const av = (a[sortBy] || '').toString().toLowerCase()
      const bv = (b[sortBy] || '').toString().toLowerCase()
      if (av < bv) return asc ? -1 : 1
      if (av > bv) return asc ? 1 : -1
      return 0
    })
    return rows
  }, [base, q, area, resp, sortBy, asc])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize)

  function toggleSort(field: SortBy) {
    if (sortBy === field) setAsc(!asc)
    else {
      setSortBy(field)
      setAsc(true)
    }
  }

  function exportCurrent() {
    exportCSV('clientes.csv', filtered)
  }

  return (
    <main className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold">Clientes (mock)</h1>
          <DataAccessBadge />
        </div>
        <Link href="/clientes/novo"><Button>Novo Cliente</Button></Link>
      </div>
      {error && <p className="text-sm text-red-700">Erro ao carregar clientes: {error}</p>}

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-2">
        <input className="rounded border px-3 py-2" placeholder="Buscar por nome ou documento" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="rounded border px-3 py-2" value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">Todas as áreas</option>
          {areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select className="rounded border px-3 py-2" value={resp} onChange={(e) => setResp(e.target.value)}>
          <option value="">Todos os responsáveis</option>
          {responsaveis.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <Button onClick={exportCurrent} className="w-full">Exportar CSV</Button>
      </div>

      <div className="card overflow-x-auto">
        <Table>
          <THead>
            <TR>
              <TH onClick={() => toggleSort('nome')} className="cursor-pointer">Nome {sortBy==='nome' ? (asc ? '▲' : '▼') : ''}</TH>
              <TH>Tipo</TH>
              <TH>Documento</TH>
              <TH onClick={() => toggleSort('area')} className="cursor-pointer">Área {sortBy==='area' ? (asc ? '▲' : '▼') : ''}</TH>
              <TH onClick={() => toggleSort('responsavel')} className="cursor-pointer">Responsável {sortBy==='responsavel' ? (asc ? '▲' : '▼') : ''}</TH>
              <TH>Ações</TH>
            </TR>
          </THead>
          <tbody>
            {pageRows.map((c) => (
              <TR key={c.id}>
                <TD><Link className="underline" href={`/clientes/${c.id}`}>{c.nome}</Link></TD>
                <TD>{c.tipo}</TD>
                <TD>{c.documento}</TD>
                <TD>{c.area}</TD>
                <TD>{c.responsavel}</TD>
                <TD>
                  <Link className="underline" href={`/clientes/${c.id}/editar`}>Editar</Link>
                </TD>
              </TR>
            ))}
          </tbody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm muted">{filtered.length} resultados</span>
        <div className="flex gap-2">
          <Button variant="secondary" disabled={page<=1} onClick={() => setPage((p)=>Math.max(1,p-1))}>Anterior</Button>
          <span className="text-sm">Página {page} de {totalPages}</span>
          <Button variant="secondary" disabled={page>=totalPages} onClick={() => setPage((p)=>Math.min(totalPages,p+1))}>Próxima</Button>
        </div>
      </div>
    </main>
  )
}
