"use client"
import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../../contexts/auth'

const PUBLIC_ROUTES = new Set<string>(['/auth', '/auth/login', '/auth/register', '/auth/forgot', '/auth/2fa', '/legal'])

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  React.useEffect(() => {
    const isPublic = Array.from(PUBLIC_ROUTES).some((p) => pathname === p || pathname.startsWith(p + '/'))
    if (!user && !isPublic) {
      router.replace('/auth/login')
    }
  }, [user, pathname, router])

  return <>{children}</>
}

