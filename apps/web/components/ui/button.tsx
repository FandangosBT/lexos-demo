"use client"
import * as React from 'react'
import clsx from 'clsx'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'secondary'
}

export function Button({ className, variant = 'default', ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2'
  const styles =
    variant === 'secondary'
      ? 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-100 focus:ring-gray-400'
      : 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-400'
  return <button className={clsx(base, styles, className)} {...props} />
}

