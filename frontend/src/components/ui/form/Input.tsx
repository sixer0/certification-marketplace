import { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

/**
 * Input component supporting text, email, password, and number types.
 * Includes error state with red border and professional focus ring.
 */
export function Input({
  type = 'text',
  error,
  disabled,
  className,
  ...props
}: InputProps) {
  const baseStyles = 'flex w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 transition-colors duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <input
      type={type}
      className={cn(
        baseStyles,
        error
          ? 'border-status-error focus-visible:ring-status-error'
          : 'border-surface-subtle hover:border-gray-400',
        className
      )}
      disabled={disabled}
      {...props}
    />
  )
}