import './globals.css'
import type { ReactNode } from 'react'
import { Shell } from '../components/layout/shell'
import { ToastProvider } from '../components/ui/toast'
import { AuthProvider } from '../contexts/auth'

export const metadata = {
  title: 'LexOS Demo',
  description: 'Protótipo demonstrativo',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const disclaimer = process.env.NEXT_PUBLIC_DEMO_DISCLAIMER
  // Wrap client UI shell inside a client component proxy
  return (
    <html lang="pt-br">
      <body>
        <AuthProvider>
          <ToastProvider>
            {disclaimer && (
              <div className="demo-banner bg-yellow-100 text-yellow-900 text-sm px-4 py-2 text-center">
                {disclaimer}
              </div>
            )}
            <Shell>{children}</Shell>
            <footer className="container mx-auto px-6 pb-8">
              <p className="text-xs text-gray-500">
                Uso demonstrativo. Consulte o <a className="underline" href="/legal">aviso legal</a>.
              </p>
            </footer>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

// client Shell lives in components/layout/shell.tsx
