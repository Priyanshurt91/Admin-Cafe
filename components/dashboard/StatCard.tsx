'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  gradient: string;
  prefix?: string;
}

export default function StatCard({ title, value, change, changeLabel, icon, gradient, prefix = '' }: StatCardProps) {
  const isPositive = change !== undefined ? change >= 0 : true;

  return (
    <div className="card p-5 flex flex-col gap-3 hover:shadow-card-hover transition-all duration-200 hover:-translate-y-0.5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
            {prefix}{typeof value === 'number' ? value.toLocaleString('en-IN') : value}
          </p>
        </div>
        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm', gradient)}>
          {icon}
        </div>
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          <span className={cn(
            'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md',
            isPositive
              ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
              : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30'
          )}>
            {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(change)}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{changeLabel ?? 'vs yesterday'}</span>
        </div>
      )}
    </div>
  );
}
