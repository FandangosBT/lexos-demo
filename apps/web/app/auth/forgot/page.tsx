"use client"
import * as React from 'react'

export default function ForgotPage() {
  const [email, setEmail] = React.useState('')
  const [sent, setSent] = React.useState(false)
  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }
  return (
    <main className="max-w-md mx-auto card p-6">
      <h1 className="text-lg font-semibold mb-4">Recuperar senha</h1>
      {sent ? (
        <p className="text-sm">Se o e-mail existir, enviaremos instruções de recuperação.</p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-sm">E-mail</label>
            <input className="w-full rounded border px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className="rounded bg-gray-900 text-white px-4 py-2 w-full">Enviar</button>
        </form>
      )}
      <p className="text-xs text-center mt-4">
        <a href="/auth/login" className="underline">Voltar ao login</a>
      </p>
    </main>
  )
}

