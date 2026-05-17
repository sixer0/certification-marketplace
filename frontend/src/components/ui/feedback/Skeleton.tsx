import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  type: 'card' | 'table-row' | 'text' | 'circle';
  className?: string;
}

/**
 * Skeleton component for loading states.
 * Provides a professional pulsating effect using Tailwind's animate-pulse.
 */
const Skeleton: React.FC<SkeletonProps> = ({ type, className }) => {
  const baseClasses = 'bg-gray-200 animate-pulse rounded';

  switch (type) {
    case 'circle':
      return (
        <div 
          className={cn(baseClasses, 'w-12 h-12 rounded-full', className)} 
        />
      );
    case 'text':
      return (
        <div 
          className={cn(baseClasses, 'h-4 w-full', className)} 
        />
      );
    case 'table-row':
      return (
        <div className={cn('flex gap-4 w-full py-4', className)}>
          <div className={cn(baseClasses, 'w-12 h-12 rounded-full')} />
          <div className="flex-1 space-y-3">
            <div className={cn(baseClasses, 'h-4 w-1/3')} />
            <div className={cn(baseClasses, 'h-4 w-1/4')} />
          </div>
        </div>
      );
    case 'card':
      return (
        <div className={cn('w-full p-6 border border-gray-100 rounded-xl space-y-4', className)}>
          <div className={cn(baseClasses, 'w-full h-40 rounded-lg')} />
          <div className={cn(baseClasses, 'h-6 w-3/4')} />
          <div className={cn(baseClasses, 'h-4 w-full')} />
          <div className={cn(baseClasses, 'h-4 w-2/3')} />
          <div className={cn(baseClasses, 'h-10 w-1/3 mt-4 rounded-lg')} />
        </div>
      );
    default:
      return null;
  }
};

export { Skeleton };
export default Skeleton;
