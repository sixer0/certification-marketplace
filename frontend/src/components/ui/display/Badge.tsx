import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning' | 'info' | 'neutral';
  children: React.ReactNode;
}

const badgeVariants = {
  success: 'bg-status-success text-white',
  error: 'bg-status-error text-white',
  warning: 'bg-status-warning text-white',
  info: 'bg-primary text-white',
  neutral: 'bg-surface-subtle text-slate-600 border border-slate-200',
};

export const Badge: React.FC<BadgeProps> = ({ 
  variant = 'neutral', 
  className, 
  children, 
  ...props 
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
