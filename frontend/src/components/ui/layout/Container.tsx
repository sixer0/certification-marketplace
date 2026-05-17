import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'main' | 'section'
}

/**
 * Container component that implements consistent app-container logic.
 * Provides standardized horizontal padding and max-width constraints.
 */
export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'container mx-auto px-4',
        className
      )}
    >
      {children}
    </Component>
  )
}