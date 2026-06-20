'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingBag, UtensilsCrossed, Tag, BarChart3,
  Users, ChefHat, Settings, LogOut, Coffee, ChevronLeft, ChevronRight, Menu,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrderContext';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/orders', icon: ShoppingBag, label: 'Orders', badge: true },
  { href: '/dashboard/menu', icon: UtensilsCrossed, label: 'Menu' },
  { href: '/dashboard/categories', icon: Tag, label: 'Categories' },
  { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/dashboard/customers', icon: Users, label: 'Customers' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const { orders, newOrderCount } = useOrders();
  const pendingCount = orders.filter(o => o.status === 'pending').length;

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 h-full z-50 sidebar-gradient border-r border-slate-700/50 flex flex-col transition-all duration-300 ease-in-out',
          collapsed ? 'w-[72px]' : 'w-64',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center h-16 px-4 border-b border-slate-700/50 flex-shrink-0',
          collapsed ? 'justify-center' : 'gap-3'
        )}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-glow flex-shrink-0">
            <Coffee size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-white font-bold text-sm leading-tight">BrewNest</p>
              <p className="text-slate-400 text-xs">Admin Panel</p>
            </div>
          )}
        </div>

        {/* Collapse toggle — desktop only */}
        <button
          onClick={onToggle}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-slate-700 border border-slate-600 items-center justify-center text-slate-400 hover:text-white hover:bg-slate-600 transition-colors z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 overflow-y-auto no-scrollbar">
          <div className="space-y-1">
            {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
              const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
              const count = badge ? pendingCount : 0;

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onMobileClose}
                  title={collapsed ? label : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 group relative',
                    isActive
                      ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
                  )}
                >
                  <div className="relative flex-shrink-0">
                    <Icon size={18} />
                    {count > 0 && collapsed && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                        {count > 9 ? '9+' : count}
                      </span>
                    )}
                  </div>
                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate">{label}</span>
                      {count > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                          {count > 99 ? '99+' : count}
                        </span>
                      )}
                    </>
                  )}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-brand-500 rounded-r-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Kitchen Display Link */}
          <div className={cn('mt-4 pt-4 border-t border-slate-700/50')}>
            <Link
              href="/kitchen"
              target="_blank"
              onClick={onMobileClose}
              title={collapsed ? 'Kitchen Display' : undefined}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-700/60 transition-all duration-150"
            >
              <ChefHat size={18} className="flex-shrink-0" />
              {!collapsed && <span>Kitchen Display</span>}
              {!collapsed && (
                <span className="ml-auto text-[10px] text-slate-500 border border-slate-600 px-1.5 py-0.5 rounded">↗</span>
              )}
            </Link>
          </div>
        </nav>

        {/* User footer */}
        <div className={cn(
          'border-t border-slate-700/50 p-3 flex-shrink-0',
          collapsed ? 'items-center' : ''
        )}>
          <div className={cn('flex items-center gap-3', collapsed && 'flex-col gap-2')}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user?.name?.charAt(0) ?? 'A'}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-semibold truncate">{user?.name}</p>
                <p className="text-slate-500 text-[11px] capitalize">{user?.role}</p>
              </div>
            )}
            <button
              onClick={logout}
              title="Logout"
              className="flex-shrink-0 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
