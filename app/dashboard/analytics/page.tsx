'use client';

import { useMemo, useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { dailySalesData, weeklySalesData, hourlySalesData, topMenuItems } from '@/data/mockData';
import { TrendingUp, TrendingDown, ShoppingBag, DollarSign, Users, Award } from 'lucide-react';
import { mockCustomers } from '@/data/mockData';

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316'];

const PERIODS = ['7 Days', '14 Days', '30 Days'];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-slate-400 mb-1.5 font-medium">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-300 capitalize">{p.name}:</span>
          <span className="text-white font-semibold">{p.name === 'revenue' ? `₹${p.value.toLocaleString('en-IN')}` : p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('30 Days');

  const totalRevenue = useMemo(() => dailySalesData.reduce((s, d) => s + d.revenue, 0), []);
  const totalOrders = useMemo(() => dailySalesData.reduce((s, d) => s + d.orders, 0), []);
  const avgOrderValue = Math.round(totalRevenue / totalOrders);
  const totalCustomers = mockCustomers.length;

  const pieData = topMenuItems.slice(0, 5).map(item => ({
    name: item.name,
    value: item.orders,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Analytics & Reports</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Performance insights for your café</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${period === p ? 'bg-brand-500 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${(totalRevenue / 1000).toFixed(0)}k`, icon: <DollarSign size={18} />, change: 18.2, color: 'stat-gradient-green' },
          { label: 'Total Orders', value: totalOrders, icon: <ShoppingBag size={18} />, change: 12.5, color: 'stat-gradient-blue' },
          { label: 'Avg Order Value', value: `₹${avgOrderValue}`, icon: <Award size={18} />, change: 5.1, color: 'stat-gradient-orange' },
          { label: 'Total Customers', value: totalCustomers, icon: <Users size={18} />, change: 22.4, color: 'stat-gradient-purple' },
        ].map(kpi => (
          <div key={kpi.label} className="card p-4">
            <div className="flex items-start justify-between mb-2">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{kpi.label}</p>
              <div className={`w-8 h-8 rounded-lg ${kpi.color} flex items-center justify-center text-white`}>{kpi.icon}</div>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp size={11} className="text-emerald-500" />
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">+{kpi.change}%</span>
              <span className="text-xs text-slate-500">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Trend */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Revenue Trend</h3>
            <p className="text-xs text-slate-500">Daily revenue over time</p>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded-lg">
            <TrendingUp size={12} /> +18.2%
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailySalesData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} width={45} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2.5} fill="url(#analyticsRevenue)" dot={false} activeDot={{ r: 5, fill: '#f59e0b' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Best Sellers + Peak Hours */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Best Sellers Pie */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Best Sellers Distribution</h3>
          <div className="flex items-center gap-4">
            <div className="h-52 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v} orders`, '']} contentStyle={{ background: '#1e293b', border: '1px solid #374151', borderRadius: '12px', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 min-w-0">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                  <span className="text-xs text-slate-600 dark:text-slate-400 truncate max-w-[110px]">{item.name}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 ml-auto">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Peak Hours */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Peak Order Hours</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlySalesData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                  {hourlySalesData.map((entry, i) => (
                    <Cell key={i} fill={entry.orders >= 70 ? '#f59e0b' : entry.orders >= 45 ? '#3b82f6' : '#64748b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-500" /> Peak (&gt;70)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> High (45-70)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> Normal</div>
          </div>
        </div>
      </div>

      {/* Top Items Table */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Best Selling Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                <th className="text-left pb-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">#</th>
                <th className="text-left pb-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Item</th>
                <th className="text-left pb-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Category</th>
                <th className="text-right pb-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Orders</th>
                <th className="text-right pb-3 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topMenuItems.map((item, i) => (
                <tr key={item.name} className="border-b border-slate-50 dark:border-slate-700/50 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/30">
                  <td className="py-3 pr-4 text-slate-400 font-bold">{i + 1}</td>
                  <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">{item.name}</td>
                  <td className="py-3 text-slate-500 dark:text-slate-400 text-xs">{item.category}</td>
                  <td className="py-3 text-right font-semibold text-slate-800 dark:text-slate-200">{item.orders}</td>
                  <td className="py-3 text-right font-bold text-brand-600 dark:text-brand-400">₹{(item.revenue / 1000).toFixed(0)}k</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
