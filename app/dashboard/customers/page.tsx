'use client';

import React from 'react';

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, Phone, Mail, ShoppingBag, DollarSign, Calendar } from 'lucide-react';
import { mockCustomers } from '@/data/mockData';
import { Customer } from '@/types';
import { cn, formatDate, formatCurrency } from '@/lib/utils';

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'totalOrders' | 'totalSpent' | 'lastOrderDate'>('totalSpent');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = useMemo(() => {
    let result = mockCustomers.filter(c =>
      !search.trim() ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
    );
    result = [...result].sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'name') cmp = a.name.localeCompare(b.name);
      else if (sortBy === 'totalOrders') cmp = a.totalOrders - b.totalOrders;
      else if (sortBy === 'totalSpent') cmp = a.totalSpent - b.totalSpent;
      else if (sortBy === 'lastOrderDate') cmp = a.lastOrderDate.getTime() - b.lastOrderDate.getTime();
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return result;
  }, [search, sortBy, sortDir]);

  const toggleSort = (key: typeof sortBy) => {
    if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(key); setSortDir('desc'); }
  };

  const SortIcon = ({ col }: { col: typeof sortBy }) =>
    sortBy === col
      ? sortDir === 'asc' ? <ChevronUp size={13} className="text-brand-500" /> : <ChevronDown size={13} className="text-brand-500" />
      : <ChevronDown size={13} className="text-slate-400 opacity-50" />;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Customer Details</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{mockCustomers.length} registered customers</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." className="input pl-9 h-9 w-56" />
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Customers', value: mockCustomers.length, icon: '👥', color: 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400' },
          {
            label: 'Total Revenue', value: `₹${(mockCustomers.reduce((s, c) => s + c.totalSpent, 0) / 1000).toFixed(0)}k`,
            icon: '💰', color: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400'
          },
          {
            label: 'Avg. Spent', value: `₹${Math.round(mockCustomers.reduce((s, c) => s + c.totalSpent, 0) / mockCustomers.length)}`,
            icon: '📊', color: 'bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-400'
          },
        ].map(stat => (
          <div key={stat.label} className={cn('card p-4 flex items-center gap-3')}>
            <span className="text-xl">{stat.icon}</span>
            <div>
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className={cn('font-bold text-lg', stat.color.split(' ').slice(2).join(' '))}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left px-4 py-3">
                  <button onClick={() => toggleSort('name')} className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200">
                    Customer <SortIcon col="name" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 hidden md:table-cell">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Contact</span>
                </th>
                <th className="text-right px-4 py-3">
                  <button onClick={() => toggleSort('totalOrders')} className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 ml-auto">
                    Orders <SortIcon col="totalOrders" />
                  </button>
                </th>
                <th className="text-right px-4 py-3">
                  <button onClick={() => toggleSort('totalSpent')} className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 ml-auto">
                    Spent <SortIcon col="totalSpent" />
                  </button>
                </th>
                <th className="text-right px-4 py-3 hidden lg:table-cell">
                  <button onClick={() => toggleSort('lastOrderDate')} className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 ml-auto">
                    Last Order <SortIcon col="lastOrderDate" />
                  </button>
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(customer => (
                <React.Fragment key={customer.id}>
                  <tr
                    className="border-b border-slate-100 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer transition-colors"
                    onClick={() => setExpanded(expanded === customer.id ? null : customer.id)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {customer.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{customer.name}</p>
                          <p className="text-xs text-slate-500 md:hidden">{customer.phone}</p>
                          <p className="text-xs text-slate-400">Since {formatDate(customer.createdAt)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                          <Phone size={11} className="text-slate-400" /> {customer.phone}
                        </div>
                        {customer.email && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Mail size={11} className="text-slate-400" /> {customer.email}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{customer.totalOrders}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="font-bold text-brand-600 dark:text-brand-400">₹{customer.totalSpent.toLocaleString('en-IN')}</span>
                    </td>
                    <td className="px-4 py-3 text-right hidden lg:table-cell text-xs text-slate-500">
                      {formatDate(customer.lastOrderDate)}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {expanded === customer.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </td>
                  </tr>
                  {expanded === customer.id && (
                    <tr key={`${customer.id}-expanded`} className="bg-slate-50 dark:bg-slate-700/30 border-b border-slate-100 dark:border-slate-700">
                      <td colSpan={6} className="px-6 py-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="flex items-center gap-2">
                            <ShoppingBag size={14} className="text-blue-500" />
                            <div>
                              <p className="text-xs text-slate-500">Total Orders</p>
                              <p className="font-bold text-slate-800 dark:text-slate-200">{customer.totalOrders}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign size={14} className="text-emerald-500" />
                            <div>
                              <p className="text-xs text-slate-500">Total Spent</p>
                              <p className="font-bold text-slate-800 dark:text-slate-200">₹{customer.totalSpent.toLocaleString('en-IN')}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-brand-500" />
                            <div>
                              <p className="text-xs text-slate-500">Last Order</p>
                              <p className="font-bold text-slate-800 dark:text-slate-200">{formatDate(customer.lastOrderDate)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Customer Since</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="text-xs bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-400 px-2.5 py-1 rounded-lg border border-brand-200 dark:border-brand-800">
                              Joined {formatDate(customer.createdAt)}
                            </span>
                            <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-lg">
                              Avg. ₹{Math.round(customer.totalSpent / customer.totalOrders)} per order
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-400">No customers found</div>
        )}
      </div>
    </div>
  );
}
