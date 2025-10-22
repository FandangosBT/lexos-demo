"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, type Role } from '../../../contexts/auth'

export default function LoginPage() {
  const { login, tenants } = useAuth()
  const router = useRouter()
  const [email, setEmail] = React.useState('demo@lexos.app')
  const [name, setName] = React.useState('Demo')
  const [role, setRole] = React.useState<Role>('admin')
  const [tenantId, setTenantId] = React.useState(tenants[0]?.id || 't1')
  const [twoFactorCode, setTwoFactorCode] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login({ email, name, role, tenantId, twoFactorCode })
      router.replace('/dashboard')
    } catch (e: any) {
      setError(String(e.message || e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-md mx-auto card p-6">
      <h1 className="text-lg font-semibold mb-4">Entrar</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="text-sm">E-mail</label>
          <input className="w-full rounded border px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Nome</label>
          <input className="w-full rounded border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Papel</label>
          <select className="w-full rounded border px-3 py-2" value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="admin">Administrador</option>
            <option value="advogado">Advogado</option>
            <option value="estagiario">Estagiário</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Escritório</label>
          <select className="w-full rounded border px-3 py-2" value={tenantId} onChange={(e) => setTenantId(e.target.value)}>
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm">Código 2FA (opcional)</label>
          <input className="w-full rounded border px-3 py-2" value={twoFactorCode} onChange={(e) => setTwoFactorCode(e.target.value)} placeholder="000000" />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="rounded bg-gray-900 text-white px-4 py-2 w-full">{loading ? 'Entrando...' : 'Entrar'}</button>
      </form>
      <p className="text-xs text-center mt-4">
        <a href="/auth/forgot" className="underline">Esqueci minha senha</a> · <a href="/auth/register" className="underline">Criar conta</a>
      </p>
    </main>
  )
}

