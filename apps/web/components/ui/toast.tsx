"use client"
import * as React from 'react'

type ToastItem = { id: number; message: string }
type Ctx = { toasts: ToastItem[]; push: (msg: string) => void; remove: (id: number) => void }

const ToastContext = React.createContext<Ctx | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])
  const push = (message: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message }])
    setTimeout(() => remove(id), 3000)
  }
  const remove = (id: number) => setToasts((t) => t.filter((x) => x.id !== id))
  return (
    <ToastContext.Provider value={{ toasts, push, remove }}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((t) => (
          <div key={t.id} className="card px-3 py-2 text-sm">{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

