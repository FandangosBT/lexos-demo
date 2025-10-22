import clsx from 'clsx'
import * as React from 'react'

type Props = React.SelectHTMLAttributes<HTMLSelectElement>

export function Select({ className, children, ...props }: Props) {
  return (
    <select
      className={clsx(
        'w-full rounded border px-3 py-2 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}

