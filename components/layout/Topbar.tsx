'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Bell, Moon, Sun, Menu, Search, RefreshCw } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/orders': 'Orders Management',
  '/dashboard/menu': 'Menu Management',
  '/dashboard/categories': 'Category Management',
  '/dashboard/analytics': 'Analytics & Reports',
  '/dashboard/customers': 'Customer Details',
  '/dashboard/settings': 'Settings',
};

interface TopbarProps {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
}

export default function Topbar({ onMenuClick, sidebarCollapsed }: TopbarProps) {
  const pathname = usePathname();
  const { newOrderCount, clearNewOrderCount, orders } = useOrders();
  const { user } = useAuth();
  const [isDark, setIsDark] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const newOrders = orders.filter(o => o.isNew);
  const title = PAGE_TITLES[pathname] ?? 'Admin Dashboard';

  const timeStr = currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dateStr = currentTime.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' });

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex-1">
        <h1 className="font-semibold text-slate-900 dark:text-slate-100 text-base truncate">{title}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">{dateStr} · {timeStr}</p>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifs(!showNotifs); clearNewOrderCount(); }}
            className="relative p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Bell size={18} />
            {newOrderCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold animate-bounce-soft">
                {newOrderCount > 9 ? '9+' : newOrderCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-12 w-80 card border-0 shadow-xl z-50 overflow-hidden animate-fade-in">
              <div className="p-3 border-b border-slate-100 dark:border-slate-700">
                <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Recent Orders</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {newOrders.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-6">No new notifications</p>
                ) : (
                  newOrders.slice(0, 5).map(o => (
                    <div key={o.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 border-b border-slate-100 dark:border-slate-700 last:border-0">
                      <div className="flex items-start gap-2">
                        <span className="w-2 h-2 mt-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                            New Order {o.orderNumber} — Table {o.tableNumber}
                          </p>
                          <p className="text-xs text-slate-500">{o.customerName} · ₹{o.totalAmount}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {user?.name?.charAt(0) ?? 'A'}
          </div>
          <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300 max-w-[100px] truncate">
            {user?.name}
          </span>
        </div>
      </div>

      {/* Click outside to close notifs */}
      {showNotifs && (
        <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
      )}
    </header>
  );
}
