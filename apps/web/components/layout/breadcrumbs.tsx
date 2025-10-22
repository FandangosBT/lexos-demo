"use client"
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Breadcrumbs() {
  const pathname = usePathname()
  const parts = pathname.split('/').filter(Boolean)
  const crumbs = parts.map((part, idx) => {
    const href = '/' + parts.slice(0, idx + 1).join('/')
    const label = decodeURIComponent(part)
    return { href, label }
  })
  return (
    <nav className="text-sm text-gray-600 dark:text-gray-300 mb-4" aria-label="breadcrumb">
      <ol className="flex gap-1 flex-wrap">
        <li><Link className="underline" href="/">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            <span>/</span>
            {i === crumbs.length - 1 ? (
              <span>{c.label}</span>
            ) : (
              <Link className="underline" href={c.href}>{c.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

