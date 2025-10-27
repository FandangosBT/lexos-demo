"use client"
import Link from 'next/link'
import * as React from 'react'
import { ThemeToggle } from '../ui/theme-toggle'
import { PresentationToggle } from '../ui/presentation-toggle'
import { Coach } from '../coach/coach'
import { useAuth } from '../../contexts/auth'

export function Navbar({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  const { user, tenants, tenant, setTenant, logout } = useAuth()
  const [coachOpen, setCoachOpen] = React.useState(false)
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur dark:bg-gray-900/80 border-gray-200 dark:border-gray-800">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <button onClick={onToggleSidebar} className="md:hidden rounded border px-2 py-1 text-sm">☰</button>
          <Link href="/" className="font-semibold">LexOS</Link>
          <nav className="hidden md:flex items-center gap-4 text-sm">
            <Link href="/clientes">Clientes</Link>
            <Link href="/processos">Processos</Link>
            <Link href="/agenda">Agenda</Link>
            <Link href="/buscar">Buscar CNJ</Link>
            <Link href="/dashboard">Dashboard</Link>
            {!!user && user.role !== 'estagiario' && (
              <Link href="/notificacoes">Notificações</Link>
            )}
            {!!user && user.role === 'admin' && (
              <Link href="/dev/massa">Dev</Link>
            )}
            <Link href="/auditoria">Auditoria</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={()=>setCoachOpen(true)} className="rounded border px-2 py-1 text-sm">Ajuda</button>
          <PresentationToggle />
          {user ? (
            <>
              <select
                className="rounded border px-2 py-1 text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
                value={tenant?.id || user.tenantId}
                onChange={(e) => setTenant(e.target.value)}
                title="Selecionar escritório"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
              <span className="text-sm">{user.name} ({user.role})</span>
              <button onClick={logout} className="rounded border px-2 py-1 text-sm">Sair</button>
            </>
          ) : (
            <Link href="/auth/login" className="text-sm underline">Entrar</Link>
          )}
          <ThemeToggle />
        </div>
      </div>
      <Coach open={coachOpen} onClose={()=>setCoachOpen(false)} />
    </header>
  )
}
