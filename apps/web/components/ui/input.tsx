import clsx from 'clsx'
import * as React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: Props) {
  return (
    <input
      className={clsx(
        'w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700',
        className,
      )}
      {...props}
    />
  )
}

