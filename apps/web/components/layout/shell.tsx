"use client"
import { useState, type ReactNode } from 'react'
import { Navbar } from './navbar'
import { Sidebar } from './sidebar'
import { Breadcrumbs } from './breadcrumbs'
import { GlobalSearch } from './search'
import { AuthGuard } from '../auth/guard'

export function Shell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <Navbar onToggleSidebar={() => setSidebarOpen((s) => !s)} />
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 p-6">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main>
            <div className="flex items-center justify-between mb-2">
              <Breadcrumbs />
              <div className="hidden md:block"><GlobalSearch /></div>
            </div>
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
