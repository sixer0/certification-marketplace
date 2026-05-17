import React, { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Badge } from './Badge';
import { Star, TrendingUp, TrendingDown, Clock } from 'lucide-react';

type CardVariant = 'course' | 'kpi' | 'generic';

interface BaseCardProps {
  className?: string;
}

interface GenericCardProps extends BaseCardProps {
  variant?: 'generic';
  children: ReactNode;
}

interface CourseCardProps extends BaseCardProps {
  variant?: 'course';
  title: string;
  description?: string;
  image?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  price: string | number;
  duration?: string;
  onEnroll?: () => void;
}

interface KpiCardProps extends BaseCardProps {
  variant?: 'kpi';
  label: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

type CardProps = CourseCardProps | KpiCardProps | GenericCardProps;

export const Card: React.FC<CardProps> = (props) => {
  const { className, variant = 'course' } = props as any;

  if (variant === 'kpi') {
    const { label, value, trend, ...rest } = props as KpiCardProps;
    return (
      <div
        className={cn(
          'bg-surface-elevated p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5',
          className
        )}
        {...rest}
      >
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <div className="flex items-end gap-2">
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          {trend && (
            <div className={cn(
              'flex items-center text-xs font-medium mb-1',
              trend.isPositive ? 'text-status-success' : 'text-status-error'
            )}>
              {trend.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              {trend.value}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'generic') {
    const { children, ...rest } = props as GenericCardProps;
    return (
      <div
        className={cn(
          'bg-surface-elevated rounded-xl border border-slate-200 shadow-sm',
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }

  // Default to Course variant
  const { title, description, image, badge, rating, reviews, price, duration, onEnroll, ...rest } = props as CourseCardProps;
  return (
    <div
      className={cn(
        'bg-surface-elevated overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 flex flex-col',
        className
      )}
      {...rest}
    >
      {image && (
        <div className="relative h-48 w-full overflow-hidden">
          <img src={image} alt={title} className="h-full w-full object-cover transition-transform hover:scale-105 duration-300" />
          {badge && (
            <div className="absolute top-3 left-3">
              <Badge>{badge}</Badge>
            </div>
          )}
        </div>
      )}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{title}</h3>
          {rating && (
            <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              {rating}
              {reviews && (
                <span className="text-slate-500 ml-1">({reviews})</span>
              )}
            </div>
          )}
        </div>
        {description && (
          <p className="text-sm text-slate-600 mb-6 line-clamp-2 flex-grow">
            {description}
          </p>
        )}
        {duration && (
          <div className="flex items-center gap-1 text-xs text-slate-500 mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}</span>
          </div>
        )}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <span className="text-xl font-bold text-primary">{price}</span>
          <button
            onClick={onEnroll}
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};
