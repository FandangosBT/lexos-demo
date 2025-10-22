import * as React from 'react'

type Item = { label: string; value: number }

export function LineChart({ data, width = 360, height = 160 }: { data: Item[]; width?: number; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  const min = Math.min(0, ...data.map((d) => d.value))
  const pad = 20
  const w = width
  const h = height
  const stepX = (w - pad * 2) / Math.max(1, data.length - 1)
  const points = data.map((d, i) => {
    const x = pad + i * stepX
    const y = pad + (1 - (d.value - min) / (max - min || 1)) * (h - pad * 2)
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} role="img" aria-label="Gráfico de linha">
      <polyline fill="none" stroke="#0f172a" strokeWidth="2" points={points} />
      {data.map((d, i) => {
        const x = pad + i * stepX
        const y = pad + (1 - (d.value - min) / (max - min || 1)) * (h - pad * 2)
        return <circle key={i} cx={x} cy={y} r={3} fill="#0f172a" />
      })}
      {data.map((d, i) => (
        <text key={i} x={pad + i * stepX} y={h - 4} textAnchor="middle" fontSize="10" fill="#6b7280">{d.label}</text>
      ))}
    </svg>
  )
}

