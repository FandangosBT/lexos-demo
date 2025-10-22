"use client"
import * as React from 'react'

export function PresentationToggle() {
  const [mounted, setMounted] = React.useState(false)
  const [on, setOn] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
    const pref = localStorage.getItem('lexos_demo_presentation')
    const isOn = pref ? pref === 'on' : false
    setOn(isOn)
    document.documentElement.classList.toggle('presentation', isOn)
  }, [])
  function toggle() {
    const next = !on
    setOn(next)
    document.documentElement.classList.toggle('presentation', next)
    localStorage.setItem('lexos_demo_presentation', next ? 'on' : 'off')
  }
  if (!mounted) return null
  return (
    <button onClick={toggle} className="rounded border px-2 py-1 text-sm" title="Modo apresentação">
      {on ? 'Apresentação: ON' : 'Apresentação: OFF'}
    </button>
  )
}

