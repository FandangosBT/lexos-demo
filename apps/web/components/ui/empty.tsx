import * as React from 'react'

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="card p-6 text-center">
      <h3 className="text-lg font-medium">{title}</h3>
      {description && <p className="text-sm muted mt-1">{description}</p>}
    </div>
  )
}

