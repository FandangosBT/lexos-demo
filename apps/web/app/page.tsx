"use client"
import Link from 'next/link'
import { Button } from '../components/ui/button'
import { useAuth } from '../contexts/auth'

export default function Home() {
  const { user } = useAuth()
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">LexOS — Protótipo</h1>
      <p className="text-gray-600">Demonstração com dados mockados e busca real por CNJ (TJSP).</p>

      {/* Quick Actions */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div className="card p-4">
          <h3 className="font-medium mb-2">Cadastrar cliente</h3>
          <p className="text-sm muted mb-3">Crie um novo cadastro com PF/PJ e contatos.</p>
          <Link href="/clientes/novo"><Button>Criar cliente</Button></Link>
        </div>
        <div className="card p-4">
          <h3 className="font-medium mb-2">Novo processo</h3>
          <p className="text-sm muted mb-3">Registre um CNJ com cliente e responsável.</p>
          <Link href="/processos/novo"><Button>Criar processo</Button></Link>
        </div>
        <div className="card p-4">
          <h3 className="font-medium mb-2">Buscar CNJ</h3>
          <p className="text-sm muted mb-3">Faça uma consulta real no TJSP.</p>
          <Link href="/buscar"><Button variant="secondary">Abrir busca</Button></Link>
        </div>
      </section>

      {/* Highlights for logged users */}
      {user && (
        <section className="card p-4">
          <h3 className="font-medium mb-2">Destaques</h3>
          <ul className="list-disc list-inside text-sm">
            <li>Use o Dashboard para evidenciar resultados (KPI cards + gráficos).</li>
            <li>Mostre uma timeline de movimentações com marcação de “novo”.</li>
            <li>Se houver CAPTCHA na busca, use o fallback com “Ver exemplo”.</li>
          </ul>
        </section>
      )}
    </main>
  )
}
