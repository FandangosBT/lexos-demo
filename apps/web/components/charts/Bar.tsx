import * as React from 'react'

type Item = { label: string; value: number }

export function BarChart({ data, height = 160 }: { data: Item[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  const barW = 28
  const gap = 16
  const width = data.length * (barW + gap) + gap
  const h = height
  return (
    <svg width={width} height={h} role="img" aria-label="Gráfico de barras">
      {data.map((d, i) => {
        const x = gap + i * (barW + gap)
        const barH = Math.round((d.value / max) * (h - 28))
        const y = h - barH - 20
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={barW} height={barH} rx={4} fill="#0f172a" />
            <text x={x + barW / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#6b7280">{d.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

