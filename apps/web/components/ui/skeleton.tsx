import clsx from 'clsx'
import * as React from 'react'

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx('animate-pulse rounded bg-gray-200 dark:bg-gray-700', className)} />
}

