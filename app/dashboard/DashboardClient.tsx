'use client';

import { useMemo } from 'react';
import {
  ShoppingBag, DollarSign, Clock, ChefHat, CheckCircle, Archive,
  TrendingUp, Users, Star, Activity,
} from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import StatCard from '@/components/dashboard/StatCard';
import { DailySalesChart, WeeklySalesChart, TopItemsChart, HourlyChart } from '@/components/dashboard/Charts';
import { mockCustomers, dailySalesData } from '@/data/mockData';
import { formatCurrency, getTimeAgo } from '@/lib/utils';

export default function DashboardPage() {
  const { orders } = useOrders();

  const stats = useMemo(() => {
    const today = orders;
    const totalRevenue = today.reduce((s, o) => s + o.totalAmount, 0);
    const pending = today.filter(o => o.status === 'pending').length;
    const preparing = today.filter(o => o.status === 'preparing').length;
    const ready = today.filter(o => o.status === 'ready').length;
    const served = today.filter(o => o.status === 'served').length;
    return { total: today.length, totalRevenue, pending, preparing, ready, served };
  }, [orders]);

  const todayRevenue = dailySalesData[dailySalesData.length - 1]?.revenue ?? 0;
  const yesterdayRevenue = dailySalesData[dailySalesData.length - 2]?.revenue ?? 1;
  const revenueChange = Math.round(((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100);

  const recentOrders = [...orders].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-amber-500 p-6 text-white shadow-glow">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -right-4 bottom-0 w-24 h-24 bg-white/10 rounded-full" />
        <div className="relative">
          <h2 className="text-xl font-bold">Good {getGreeting()}! ☕</h2>
          <p className="text-brand-100 text-sm mt-1">Here&apos;s what&apos;s happening at BrewNest today.</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-brand-200 text-xs">Total Orders</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="text-2xl font-bold">₹{(stats.totalRevenue / 1000).toFixed(1)}k</p>
              <p className="text-brand-200 text-xs">Revenue</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.pending}</p>
              <p className="text-brand-200 text-xs">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Today's Orders"
          value={stats.total}
          change={12}
          icon={<ShoppingBag size={20} />}
          gradient="stat-gradient-orange"
        />
        <StatCard
          title="Total Revenue"
          value={`₹${(stats.totalRevenue / 1000).toFixed(1)}k`}
          change={revenueChange}
          icon={<DollarSign size={20} />}
          gradient="stat-gradient-green"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={<Clock size={20} />}
          gradient="stat-gradient-orange"
        />
        <StatCard
          title="Preparing"
          value={stats.preparing}
          icon={<ChefHat size={20} />}
          gradient="stat-gradient-blue"
        />
        <StatCard
          title="Ready"
          value={stats.ready}
          icon={<CheckCircle size={20} />}
          gradient="stat-gradient-green"
        />
        <StatCard
          title="Served"
          value={stats.served}
          icon={<Archive size={20} />}
          gradient="stat-gradient-slate"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <DailySalesChart />
        </div>
        <TopItemsChart />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <WeeklySalesChart />
        <HourlyChart />
      </div>

      {/* Recent Orders + Quick Stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2 card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-brand-100 dark:bg-brand-950/40 flex items-center justify-center text-brand-700 dark:text-brand-400 text-sm font-bold flex-shrink-0">
                  T{order.tableNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{order.customerName}</p>
                    <span className="text-xs text-slate-500">{order.orderNumber}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {order.items.map(i => i.name).join(', ')}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">₹{order.totalAmount}</p>
                  <StatusPill status={order.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg stat-gradient-purple flex items-center justify-center">
                <Users size={16} className="text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Customers</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{mockCustomers.length}</p>
            <p className="text-xs text-slate-500 mt-1">Total registered customers</p>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg stat-gradient-orange flex items-center justify-center">
                <Star size={16} className="text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Top Item</h3>
            </div>
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">Cappuccino</p>
            <p className="text-xs text-slate-500 mt-1">342 orders this month</p>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg stat-gradient-green flex items-center justify-center">
                <Activity size={16} className="text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Avg. Order</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">₹685</p>
            <p className="text-xs text-slate-500 mt-1">Average order value today</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

function StatusPill({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    preparing: 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
    ready: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
    served: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
  };
  return (
    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md capitalize ${colors[status] || ''}`}>
      {status}
    </span>
  );
}
