'use client';

import { useState, useCallback } from 'react';
import { Clock, ChevronRight, Phone, User, Table2, FileText, UtensilsCrossed, Sparkles } from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { cn, getTimeAgo, getNextStatus, getStatusLabel, formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useOrders } from '@/contexts/OrderContext';

const STATUS_COLORS = {
  pending: {
    card: 'border-amber-200 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/10',
    badge: 'badge-pending',
    btn: 'bg-blue-500 hover:bg-blue-600 text-white',
    btnLabel: 'Start Preparing',
    dot: 'bg-amber-500',
  },
  preparing: {
    card: 'border-blue-200 dark:border-blue-800/60 bg-blue-50/50 dark:bg-blue-950/10',
    badge: 'badge-preparing',
    btn: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    btnLabel: 'Mark as Ready',
    dot: 'bg-blue-500',
  },
  ready: {
    card: 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/10',
    badge: 'badge-ready',
    btn: 'bg-slate-500 hover:bg-slate-600 text-white',
    btnLabel: 'Mark Served',
    dot: 'bg-emerald-500',
  },
  served: {
    card: 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50',
    badge: 'badge-served',
    btn: '',
    btnLabel: '',
    dot: 'bg-slate-400',
  },
};

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const { updateOrderStatus } = useOrders();
  const colors = STATUS_COLORS[order.status];
  const nextStatus = getNextStatus(order.status);

  const handleAdvance = useCallback(() => {
    if (!nextStatus) return;
    updateOrderStatus(order.id, nextStatus);
    toast.success(`Order ${order.orderNumber} → ${getStatusLabel(nextStatus)}`);
  }, [order.id, order.orderNumber, nextStatus, updateOrderStatus]);

  return (
    <div className={cn(
      'relative rounded-2xl border p-4 flex flex-col gap-3 shadow-card transition-all duration-300',
      colors.card,
      order.isNew && 'new-order animate-bounce-soft'
    )}>
      {/* New badge */}
      {order.isNew && (
        <div className="absolute -top-2 -right-2 bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-glow animate-bounce-soft">
          <Sparkles size={8} /> NEW
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className={cn('w-2 h-2 rounded-full flex-shrink-0 animate-pulse', colors.dot)} />
          <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{order.orderNumber}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Clock size={11} /> {getTimeAgo(order.createdAt)}
          </span>
        </div>
        <span className={colors.badge}>{getStatusLabel(order.status)}</span>
      </div>

      {/* Table & Customer */}
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <Table2 size={12} className="text-slate-400" />
          <span className="font-semibold">Table {order.tableNumber}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 truncate">
          <User size={12} className="text-slate-400 flex-shrink-0" />
          <span className="truncate">{order.customerName}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 col-span-2">
          <Phone size={12} className="text-slate-400 flex-shrink-0" />
          <span>{order.customerPhone}</span>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white/60 dark:bg-slate-800/60 rounded-xl p-3 space-y-1.5">
        {order.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 text-[10px]">
                {item.quantity}×
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-medium">{item.name}</span>
            </div>
            <span className="font-semibold text-slate-800 dark:text-slate-200">₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {/* Special instructions */}
      {order.specialInstructions && (
        <div className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg px-2.5 py-2">
          <FileText size={11} className="text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
          <span className="italic">{order.specialInstructions}</span>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
        <div>
          <span className="text-xs text-slate-500">Total</span>
          <p className="font-bold text-slate-900 dark:text-slate-100">₹{order.totalAmount}</p>
        </div>
        {nextStatus && (
          <button
            onClick={handleAdvance}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95',
              colors.btn
            )}
          >
            {colors.btnLabel}
            <ChevronRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
}
