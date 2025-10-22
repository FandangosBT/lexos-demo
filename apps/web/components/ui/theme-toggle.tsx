"use client"
import * as React from 'react'

export function ThemeToggle() {
  const [mounted, setMounted] = React.useState(false)
  const [dark, setDark] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
    const pref = localStorage.getItem('theme')
    const isDark = pref ? pref === 'dark' : false
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])
  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }
  if (!mounted) return null
  return (
    <button
      onClick={toggle}
      className="rounded border px-3 py-2 text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
      title={dark ? 'Tema escuro' : 'Tema claro'}
    >
      {dark ? '🌙' : '☀️'}
    </button>
  )
}

