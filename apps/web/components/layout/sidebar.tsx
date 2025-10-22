"use client"
import Link from 'next/link'
import * as React from 'react'

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <aside className="md:w-60">
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={onClose} />
      )}
      <div className={`fixed z-50 md:static top-0 left-0 h-full md:h-auto w-64 md:w-60 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-4 text-sm space-y-2">
          <p className="uppercase text-xs tracking-wide text-gray-500">Navegação</p>
          <ul className="space-y-1">
            <li><Link href="/clientes" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Clientes</Link></li>
            <li><Link href="/processos" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Processos</Link></li>
            <li><Link href="/buscar" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Buscar CNJ</Link></li>
            <li><Link href="/dashboard" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Dashboard</Link></li>
            <li><Link href="/notificacoes" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Notificações</Link></li>
            <li><Link href="/config" onClick={onClose} className="block rounded px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800">Configurações</Link></li>
          </ul>
        </div>
      </div>
    </aside>
  )
}

