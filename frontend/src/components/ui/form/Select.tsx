import { SelectHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  children: ReactNode
}

interface SelectGroupProps {
  label: string
  children: ReactNode
}

/**
 * Select component with custom styling and optional group support.
 * Uses a professional dropdown design with hover/focus states.
 */
export function Select({
  error,
  disabled,
  className,
  children,
  ...props
}: SelectProps) {
  const baseStyles = 'flex w-full appearance-none rounded-lg border bg-white px-3 py-2 pr-10 text-sm text-gray-900 placeholder:text-gray-500 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <div className="relative">
      <select
        className={cn(
          baseStyles,
          error
            ? 'border-status-error focus-visible:ring-status-error'
            : 'border-surface-subtle hover:border-gray-400',
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
    </div>
  )
}

/**
 * OptionGroup component for grouping related select options.
 * Provides visual separation with a label.
 */
export function OptionGroup({ label, children }: SelectGroupProps) {
  return (
    <optgroup label={label} className="text-gray-900">
      {children}
    </optgroup>
  )
}