import { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import { Check } from 'lucide-react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

/**
 * Custom styled checkbox component with professional active/checked state.
 * Uses the primary color for the checked state and includes proper focus ring.
 */
export function Checkbox({
  checked,
  disabled,
  className,
  id,
  ...props
}: CheckboxProps) {
  return (
    <div className="flex items-center">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          disabled={disabled}
          className="sr-only"
          {...props}
        />
        <div
          className={cn(
            'flex h-5 w-5 items-center justify-center rounded border transition-colors duration-200',
            checked
              ? 'border-primary bg-primary'
              : 'border-surface-subtle bg-white hover:border-gray-400',
            disabled && 'cursor-not-allowed opacity-50',
            !disabled && 'cursor-pointer'
          )}
        >
          {checked && <Check className="h-3.5 w-3.5 text-white" />}
        </div>
      </div>
    </div>
  )
}