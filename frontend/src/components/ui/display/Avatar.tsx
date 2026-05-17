import React from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away' | 'none';
}

const sizeVariants = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-base',
  xl: 'h-24 w-24 text-lg',
};

const statusVariants = {
  online: 'bg-status-success',
  offline: 'bg-slate-400',
  away: 'bg-status-warning',
  none: 'hidden',
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  fallback,
  size = 'md',
  status = 'none',
  className,
  ...props
}) => {
  const initials = fallback || (alt ? alt.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : '??');

  return (
    <div className={cn('relative inline-block', className)} {...props}>
      <div
        className={cn(
          'flex items-center justify-center rounded-full bg-surface-subtle text-slate-600 overflow-hidden border border-slate-200',
          sizeVariants[size]
        )}
      >
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <span className="font-medium">{initials}</span>
        )}
      </div>
      {status !== 'none' && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full border-2 border-white',
            statusVariants[status]
          )}
        />
      )}
    </div>
  );
};
