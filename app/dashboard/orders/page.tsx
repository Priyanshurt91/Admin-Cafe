'use client';

import { useState, useMemo, useEffect } from 'react';
import { RefreshCw, Filter, Search } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { OrderCard } from '@/components/orders/OrderCard';
import { OrderStatus } from '@/types';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const FILTERS: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'All Orders', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Preparing', value: 'preparing' },
  { label: 'Ready', value: 'ready' },
  { label: 'Served', value: 'served' },
];

const FILTER_COLORS: Record<string, string> = {
  all: 'bg-slate-800 text-white',
  pending: 'bg-amber-500 text-white',
  preparing: 'bg-blue-500 text-white',
  ready: 'bg-emerald-500 text-white',
  served: 'bg-slate-500 text-white',
};

export default function OrdersPage() {
  const { orders } = useOrders();
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Count per status
  const counts = useMemo(() => ({
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    served: orders.filter(o => o.status === 'served').length,
  }), [orders]);

  const filtered = useMemo(() => {
    let result = filter === 'all' ? orders : orders.filter(o => o.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(o =>
        o.customerName.toLowerCase().includes(q) ||
        o.orderNumber.toLowerCase().includes(q) ||
        String(o.tableNumber).includes(q)
      );
    }
    return [...result].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [orders, filter, search]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(r => setTimeout(r, 600));
    setRefreshing(false);
    toast.success('Orders refreshed');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Live Orders</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {counts.pending} pending · {counts.preparing} preparing · {counts.ready} ready
          </p>
        </div>
        <div className="sm:ml-auto flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input pl-9 h-9 w-48"
            />
          </div>
          <button
            onClick={handleRefresh}
            className="btn-secondary h-9 px-3"
          >
            <RefreshCw size={14} className={cn(refreshing && 'animate-spin')} />
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150',
              filter === f.value
                ? FILTER_COLORS[f.value]
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            )}
          >
            {f.label}
            <span className={cn(
              'w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold',
              filter === f.value ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
            )}>
              {counts[f.value]}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      {filtered.length === 0 ? (
        <div className="card py-20 flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-2xl">📋</div>
          <p className="text-slate-600 dark:text-slate-400 font-medium">No orders found</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm">Try changing the filter or search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filtered.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
