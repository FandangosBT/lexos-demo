"use client"
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../../contexts/auth'

export default function TwoFAPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [code, setCode] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!/^\d{6}$/.test(code)) {
      setError('Código inválido. Use 6 dígitos.')
      return
    }
    router.replace('/dashboard')
  }

  return (
    <main className="max-w-md mx-auto card p-6">
      <h1 className="text-lg font-semibold mb-4">Verificação em duas etapas</h1>
      {user ? (
        <p className="text-sm mb-3">Confirme o acesso para <strong>{user.email}</strong>.</p>
      ) : (
        <p className="text-sm mb-3">Confirme o acesso.</p>
      )}
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="text-sm">Código</label>
          <input className="w-full rounded border px-3 py-2" value={code} onChange={(e) => setCode(e.target.value)} placeholder="000000" />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button className="rounded bg-gray-900 text-white px-4 py-2 w-full">Confirmar</button>
      </form>
      <p className="text-xs text-center mt-4">
        <a href="/auth/login" className="underline">Voltar ao login</a>
      </p>
    </main>
  )
}

