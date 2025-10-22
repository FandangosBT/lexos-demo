"use client"
import * as React from 'react'

export type Role = 'admin' | 'advogado' | 'estagiario'
export type Tenant = { id: string; name: string }
export type User = { id: string; name: string; email: string; role: Role; tenantId: string }

type AuthContextType = {
  user: User | null
  tenant: Tenant | null
  tenants: Tenant[]
  login: (params: { email: string; name?: string; role: Role; tenantId: string; twoFactorCode?: string }) => Promise<void>
  logout: () => void
  register: (params: { email: string; name: string; role: Role; tenantId: string }) => Promise<void>
  setTenant: (tenantId: string) => void
}

const AuthContext = React.createContext<AuthContextType | null>(null)

const STORAGE_KEY = 'lexos_demo_auth_v1'
const DEFAULT_TENANTS: Tenant[] = [
  { id: 't1', name: 'Silva & Associados' },
  { id: 't2', name: 'Lex & Co' },
  { id: 't3', name: 'Equipe Demo' },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [tenants, setTenants] = React.useState<Tenant[]>(DEFAULT_TENANTS)

  const tenant = React.useMemo(() => tenants.find((t) => t.id === user?.tenantId) || null, [tenants, user])

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed?.user) setUser(parsed.user)
        if (parsed?.tenants?.length) setTenants(parsed.tenants)
      }
    } catch {}
  }, [])

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, tenants }))
    } catch {}
  }, [user, tenants])

  async function login(params: { email: string; name?: string; role: Role; tenantId: string; twoFactorCode?: string }) {
    // 2FA simulado: aceitar qualquer código de 6 dígitos ou vazio se não exigido
    if (params.twoFactorCode && !/^\d{6}$/.test(params.twoFactorCode)) {
      throw new Error('Código 2FA inválido (use 6 dígitos).')
    }
    const u: User = {
      id: `${Date.now()}`,
      email: params.email,
      name: params.name || params.email.split('@')[0],
      role: params.role,
      tenantId: params.tenantId,
    }
    setUser(u)
  }

  function logout() {
    setUser(null)
  }

  async function register(params: { email: string; name: string; role: Role; tenantId: string }) {
    const u: User = {
      id: `${Date.now()}`,
      email: params.email,
      name: params.name,
      role: params.role,
      tenantId: params.tenantId,
    }
    setUser(u)
  }

  function setTenant(tenantId: string) {
    if (!user) return
    setUser({ ...user, tenantId })
  }

  return (
    <AuthContext.Provider value={{ user, tenant, tenants, login, logout, register, setTenant }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

