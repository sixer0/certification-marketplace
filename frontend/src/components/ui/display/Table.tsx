import React from 'react';
import { cn } from '@/utils/cn';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export const Table: React.FC<TableProps> = ({ className, ...props }) => (
  <div className="relative w-full overflow-auto rounded-xl border border-slate-200">
    <table className={cn('w-full caption-bottom text-sm', className)} {...props} />
  </div>
);

interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export const TableHeader: React.FC<TableHeaderProps> = ({ className, ...props }) => (
  <thead className={cn('bg-surface-subtle border-b border-slate-200', className)} {...props} />
);

interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: React.ReactNode;
  isZebra?: boolean;
}

export const TableRow: React.FC<TableRowProps> = ({ className, isZebra, ...props }) => (
  <tr 
    className={cn(
      'border-b border-slate-100 transition-colors hover:bg-slate-50',
      isZebra && 'odd:bg-surface-elevated even:bg-white',
      className
    )} 
    {...props} 
  />
);

interface TableCellProps extends React.HTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
  isHeader?: boolean;
  sortDirection?: 'asc' | 'desc' | 'none';
  colSpan?: number;
}

export const TableCell: React.FC<TableCellProps> = ({ 
  className, 
  isHeader, 
  sortDirection, 
  children, 
  ...props 
}) => {
  return (
    <td 
      className={cn(
        'p-4 align-middle',
        isHeader && 'font-semibold text-slate-900',
        !isHeader && 'text-slate-600',
        className
      )} 
      {...props}
    >
      <div className={cn('flex items-center gap-2', isHeader && 'cursor-pointer select-none')}>
        {children}
        {isHeader && sortDirection !== 'none' && (
          sortDirection === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
        )}
        {isHeader && sortDirection === 'none' && (
          <div className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronUp className="w-4 h-4" />
          </div>
        )}
      </div>
    </td>
  );
};

// Additional Table Helpers for Layout
export const TableBody: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <tbody className={cn('', className)}>{children}</tbody>
);

export const TableHead: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <th className={cn('p-4 text-left font-semibold text-slate-900 border-b border-slate-200 bg-surface-subtle', className)}>{children}</th>
);
