import clsx from 'clsx'
import * as React from 'react'

type Props = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'success' | 'warning' | 'info'
}

export function Badge({ className, variant = 'default', ...props }: Props) {
  const color =
    variant === 'success'
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      : variant === 'warning'
      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
      : variant === 'info'
      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
      : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
  return <span className={clsx('inline-flex items-center px-2 py-0.5 rounded text-xs', color, className)} {...props} />
}

