import * as React from 'react'

type Slice = { label: string; value: number; color?: string }

export function PieChart({ data, size = 160 }: { data: Slice[]; size?: number }) {
  const total = Math.max(1, data.reduce((sum, d) => sum + d.value, 0))
  const radius = size / 2
  const cx = radius
  const cy = radius
  let angle = -Math.PI / 2
  const colors = ['#0ea5e9', '#22c55e', '#f97316', '#e11d48', '#8b5cf6', '#06b6d4']

  function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`
  }

  const slices = data.map((d, i) => {
    const sliceAngle = (d.value / total) * (Math.PI * 2)
    const path = arcPath(cx, cy, radius, angle, angle + sliceAngle)
    const fill = d.color || colors[i % colors.length]
    angle += sliceAngle
    return { path, fill, label: d.label, value: d.value }
  })

  return (
    <svg width={size} height={size} role="img" aria-label="Gráfico de pizza">
      {slices.map((s, i) => <path key={i} d={s.path} fill={s.fill} />)}
    </svg>
  )
}

