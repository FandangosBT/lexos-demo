"use client"
import * as React from 'react'
import { upsertClient, type Client } from '../../../lib/mock-store'
import { upsertProcess, type Process } from '../../../lib/process-store'
import { cnjFake, pick, cpfFake, cnpjFake, phoneBr } from '../../../lib/random'

export default function MassaPage() {
  const [busy, setBusy] = React.useState(false)
  const [log, setLog] = React.useState<string[]>([])

  function append(msg: string) {
    setLog((l) => [msg, ...l].slice(0, 50))
  }

  async function gerarClientes(qtd = 15) {
    setBusy(true)
    append(`Gerando ${qtd} clientes...`)
    const areas = ['Cível', 'Trabalhista', 'Tributário', 'Família', 'Consumidor', 'Empresarial']
    const nomes = ['Maria', 'Carlos', 'Ana', 'João', 'Fernanda', 'Rafael', 'Paulo', 'Luciana', 'Bruno', 'Beatriz']
    const sobrenomes = ['Silva', 'Souza', 'Pereira', 'Lima', 'Rocha', 'Nunes', 'Alves', 'Prado', 'Rezende', 'Gomes']
    try {
      for (let i = 0; i < qtd; i++) {
        const isPJ = Math.random() < 0.3
        const nome = `${pick(nomes)} ${pick(sobrenomes)}`
        const c: Client = {
          id: `c${Date.now()}${i}`,
          tipo: isPJ ? 'PJ' : 'PF',
          nome: isPJ ? `${nome} LTDA` : nome,
          documento: isPJ ? cnpjFake() : cpfFake(),
          email: `${nome.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          telefone: phoneBr(),
          area: pick(areas),
          responsavel: pick(['Dr. João', 'Dra. Ana', 'Dr. Pedro', 'Dra. Bia', 'Dr. Lucas']),
        }
        await upsertClient(c)
      }
      append('Clientes gerados com sucesso.')
    } finally {
      setBusy(false)
    }
  }

  async function gerarProcessos(qtd = 15) {
    setBusy(true)
    append(`Gerando ${qtd} processos...`)
    const areas = ['Cível', 'Trabalhista', 'Tributário', 'Família', 'Consumidor', 'Empresarial']
    try {
      // Obter clientes para associação
      const r = await fetch('/api/mock/clients')
      const clients: Client[] = await r.json()
      const usersR = await fetch('/api/mock/users')
      const users: { name: string }[] = await usersR.json()
      for (let i = 0; i < qtd; i++) {
        const cnj = cnjFake()
        const cli = pick(clients)
        const p: Process = {
          cnj,
          cliente_id: cli.id,
          responsavel: pick(users).name,
          area: pick(areas),
          status: pick(['Em andamento', 'Encerrado', 'Aguardando movimentação'])
        }
        await upsertProcess(p)
      }
      append('Processos gerados com sucesso.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="space-y-4">
      <h1 className="text-xl font-semibold">Gerar Massa de Dados (Demo)</h1>
      <p className="text-sm muted">Gera clientes e processos mock e salva no armazenamento local do navegador (overrides).</p>
      <div className="flex gap-2">
        <button disabled={busy} onClick={() => gerarClientes(15)} className="rounded bg-gray-900 text-white px-4 py-2">Gerar 15 clientes</button>
        <button disabled={busy} onClick={() => gerarProcessos(15)} className="rounded bg-gray-900 text-white px-4 py-2">Gerar 15 processos</button>
      </div>
      <section className="card p-4">
        <h2 className="font-medium mb-2">Log</h2>
        <ul className="text-xs space-y-1">
          {log.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      </section>
    </main>
  )
}

