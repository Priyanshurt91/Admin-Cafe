'use client';

import { useState, useEffect, useMemo } from 'react';
import { Clock, RefreshCw, ChevronRight, Coffee, AlertCircle } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { Order, OrderStatus } from '@/types';
import { cn, getTimeAgo, getStatusLabel, getNextStatus } from '@/lib/utils';
import toast from 'react-hot-toast';

const KITCHEN_STATUS: OrderStatus[] = ['pending', 'preparing', 'ready'];

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    header: 'bg-amber-500',
    border: 'border-amber-300 dark:border-amber-700',
    text: 'text-amber-800 dark:text-amber-200',
    badge: 'bg-amber-500 text-white',
    dot: 'bg-amber-500',
    btnLabel: 'Start Preparing',
    btnClass: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  preparing: {
    label: 'Preparing',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    header: 'bg-blue-600',
    border: 'border-blue-300 dark:border-blue-700',
    text: 'text-blue-800 dark:text-blue-200',
    badge: 'bg-blue-600 text-white',
    dot: 'bg-blue-500',
    btnLabel: 'Mark Ready',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  ready: {
    label: 'Ready to Serve',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    header: 'bg-emerald-600',
    border: 'border-emerald-300 dark:border-emerald-700',
    text: 'text-emerald-800 dark:text-emerald-200',
    badge: 'bg-emerald-600 text-white',
    dot: 'bg-emerald-500',
    btnLabel: 'Mark Served',
    btnClass: 'bg-slate-600 hover:bg-slate-700 text-white',
  },
  served: {
    label: 'Served',
    bg: 'bg-slate-50 dark:bg-slate-800/50',
    header: 'bg-slate-500',
    border: 'border-slate-200 dark:border-slate-700',
    text: 'text-slate-700 dark:text-slate-300',
    badge: 'bg-slate-500 text-white',
    dot: 'bg-slate-400',
    btnLabel: '',
    btnClass: '',
  },
};

function KitchenOrderCard({ order }: { order: Order }) {
  const { updateOrderStatus } = useOrders();
  const cfg = STATUS_CONFIG[order.status];
  const nextStatus = getNextStatus(order.status);
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    const update = () => setElapsed(getTimeAgo(order.createdAt));
    update();
    const t = setInterval(update, 30000);
    return () => clearInterval(t);
  }, [order.createdAt]);

  const handleAdvance = () => {
    if (!nextStatus) return;
    updateOrderStatus(order.id, nextStatus);
    toast.success(`${order.orderNumber} → ${getStatusLabel(nextStatus)}`);
  };

  return (
    <div className={cn('rounded-2xl border-2 overflow-hidden shadow-lg transition-all duration-300', cfg.border, cfg.bg, order.isNew && 'ring-4 ring-amber-400 shadow-amber-200 dark:shadow-amber-900/40')}>
      {/* Color header bar */}
      <div className={cn('px-4 py-3 flex items-center justify-between', cfg.header)}>
        <div className="flex items-center gap-3">
          <span className="text-white font-black text-2xl">{order.orderNumber}</span>
          <div className="bg-white/20 text-white text-sm font-bold px-2.5 py-1 rounded-xl">
            Table {order.tableNumber}
          </div>
        </div>
        {order.isNew && (
          <span className="bg-white text-amber-600 text-xs font-black px-2.5 py-1 rounded-xl animate-bounce-soft">
            🔔 NEW
          </span>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Customer */}
        <div>
          <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{order.customerName}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
            <Clock size={13} /> {elapsed}
          </p>
        </div>

        {/* Items — large readable text */}
        <div className="space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/70 dark:bg-slate-700/60 rounded-xl px-3 py-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900/10 dark:bg-white/10 flex items-center justify-center font-black text-slate-700 dark:text-slate-300 text-lg">
                {item.quantity}
              </div>
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-base flex-1">{item.name}</span>
              <span className="text-sm text-slate-500">× {item.quantity}</span>
            </div>
          ))}
        </div>

        {/* Special instructions */}
        {order.specialInstructions && (
          <div className="flex items-start gap-2 bg-yellow-100 dark:bg-yellow-950/40 border border-yellow-300 dark:border-yellow-700 rounded-xl px-3 py-2.5">
            <AlertCircle size={15} className="text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300 italic">{order.specialInstructions}</p>
          </div>
        )}

        {/* Action button */}
        {nextStatus && (
          <button
            onClick={handleAdvance}
            className={cn(
              'w-full py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95',
              cfg.btnClass
            )}
          >
            {cfg.btnLabel}
            <ChevronRight size={18} />
          </button>
        )}

        {!nextStatus && (
          <div className="w-full py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 bg-slate-200 dark:bg-slate-700 text-slate-500">
            ✓ Completed
          </div>
        )}
      </div>
    </div>
  );
}

export default function KitchenDisplayPage() {
  const { orders } = useOrders();
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentTime(new Date());
      setLastRefresh(new Date());
    }, 10000);
    return () => clearInterval(t);
  }, []);

  const kitchenOrders = useMemo(() =>
    orders
      .filter(o => KITCHEN_STATUS.includes(o.status))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    [orders]
  );

  const counts = useMemo(() => ({
    pending: kitchenOrders.filter(o => o.status === 'pending').length,
    preparing: kitchenOrders.filter(o => o.status === 'preparing').length,
    ready: kitchenOrders.filter(o => o.status === 'ready').length,
  }), [kitchenOrders]);

  const timeStr = currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Kitchen Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <Coffee size={20} />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Kitchen Display</h1>
            <p className="text-slate-400 text-xs">BrewNest Café — Live Order Board</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Status counts */}
          <div className="hidden md:flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-slate-300">{counts.pending} Pending</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-slate-300">{counts.preparing} Preparing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-slate-300">{counts.ready} Ready</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-black text-white font-mono">{timeStr}</p>
            <p className="text-slate-400 text-xs">Auto-refresh every 10s</p>
          </div>
        </div>
      </header>

      {/* Column layout by status */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {KITCHEN_STATUS.map(status => {
          const cfg = STATUS_CONFIG[status];
          const statusOrders = kitchenOrders.filter(o => o.status === status);
          return (
            <div key={status}>
              {/* Column header */}
              <div className={cn('flex items-center justify-between px-4 py-3 rounded-xl mb-4', cfg.header)}>
                <h2 className="text-lg font-black text-white flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-white/40 animate-pulse" />
                  {cfg.label}
                </h2>
                <span className="bg-white/25 text-white font-black text-lg w-9 h-9 flex items-center justify-center rounded-xl">
                  {statusOrders.length}
                </span>
              </div>

              {/* Orders */}
              <div className="space-y-4">
                {statusOrders.length === 0 ? (
                  <div className="bg-slate-800/50 border border-slate-700 rounded-2xl py-12 flex flex-col items-center gap-2">
                    <span className="text-4xl opacity-30">🍽</span>
                    <p className="text-slate-500 font-medium">No {status} orders</p>
                  </div>
                ) : (
                  statusOrders.map(order => (
                    <KitchenOrderCard key={order.id} order={order} />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 flex items-center justify-between text-xs text-slate-600">
        <span>BrewNest Admin — Kitchen Display</span>
        <span className="flex items-center gap-1.5">
          <RefreshCw size={11} className="animate-spin" style={{ animationDuration: '3s' }} />
          Auto-refreshing
        </span>
      </div>
    </div>
  );
}
