import { LabelHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

/**
 * Label component with standardized typography.
 * Uses text-sm and font-medium for consistent form labeling.
 */
export function Label({
  className,
  required,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        'text-sm font-medium text-gray-700',
        className
      )}
      {...props}
    >
      {children}
      {required && <span className="ml-0.5 text-status-error">*</span>}
    </label>
  )
}