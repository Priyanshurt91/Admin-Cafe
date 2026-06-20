'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  ReactNode,
} from 'react';
import { Order, OrderStatus, MenuItem, Category } from '@/types';
import { mockOrders, mockMenuItems, mockCategories } from '@/data/mockData';
import { generateOrderId, generateOrderNumber } from '@/lib/utils';

interface OrderContextType {
  orders: Order[];
  menuItems: MenuItem[];
  categories: Category[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addMenuItem: (item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleMenuItemAvailability: (id: string) => void;
  addCategory: (cat: Omit<Category, 'id' | 'itemCount'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  newOrderCount: number;
  clearNewOrderCount: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  } catch {
    // Audio context not available
  }
}

// Sample new orders for simulation
const SIMULATED_ORDERS = [
  {
    tableNumber: 8,
    customerName: 'Arjun Kumar',
    customerPhone: '+91 99887 66554',
    items: [{ id: 'sim-1', menuItemId: 'mi-5', name: 'Margherita Pizza', price: 450, quantity: 1, image: '' }],
    totalAmount: 450,
    specialInstructions: '',
  },
  {
    tableNumber: 11,
    customerName: 'Divya Menon',
    customerPhone: '+91 88776 55443',
    items: [
      { id: 'sim-2', menuItemId: 'mi-1', name: 'Cappuccino', price: 180, quantity: 2, image: '' },
      { id: 'sim-3', menuItemId: 'mi-12', name: 'Chocolate Brownie', price: 180, quantity: 1, image: '' },
    ],
    totalAmount: 540,
    specialInstructions: 'Less sugar',
  },
];

let simIndex = 0;

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuItems);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [newOrderCount, setNewOrderCount] = useState(0);
  const isFirstRun = useRef(true);

  // Simulate incoming orders every 30 seconds
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const interval = setInterval(() => {
      const template = SIMULATED_ORDERS[simIndex % SIMULATED_ORDERS.length];
      simIndex++;
      const newOrder: Order = {
        id: generateOrderId(),
        orderNumber: generateOrderNumber(),
        tableNumber: template.tableNumber,
        customerName: template.customerName,
        customerPhone: template.customerPhone,
        items: template.items,
        totalAmount: template.totalAmount,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
        specialInstructions: template.specialInstructions,
        isNew: true,
      };
      setOrders(prev => [newOrder, ...prev]);
      setNewOrderCount(prev => prev + 1);
      playNotificationSound();

      // Remove "isNew" flag after 5 seconds
      setTimeout(() => {
        setOrders(prev =>
          prev.map(o => o.id === newOrder.id ? { ...o, isNew: false } : o)
        );
      }, 5000);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status, updatedAt: new Date(), isNew: false } : o)
    );
  }, []);

  const addMenuItem = useCallback((item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `mi-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setMenuItems(prev => [newItem, ...prev]);
    setCategories(prev =>
      prev.map(c => c.name === item.category ? { ...c, itemCount: c.itemCount + 1 } : c)
    );
  }, []);

  const updateMenuItem = useCallback((id: string, updates: Partial<MenuItem>) => {
    setMenuItems(prev =>
      prev.map(item => item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item)
    );
  }, []);

  const deleteMenuItem = useCallback((id: string) => {
    setMenuItems(prev => {
      const item = prev.find(i => i.id === id);
      if (item) {
        setCategories(cats =>
          cats.map(c => c.name === item.category ? { ...c, itemCount: Math.max(0, c.itemCount - 1) } : c)
        );
      }
      return prev.filter(i => i.id !== id);
    });
  }, []);

  const toggleMenuItemAvailability = useCallback((id: string) => {
    setMenuItems(prev =>
      prev.map(item => item.id === id ? { ...item, isAvailable: !item.isAvailable, updatedAt: new Date() } : item)
    );
  }, []);

  const addCategory = useCallback((cat: Omit<Category, 'id' | 'itemCount'>) => {
    const newCat: Category = { ...cat, id: `cat-${Date.now()}`, itemCount: 0 };
    setCategories(prev => [...prev, newCat]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  }, []);

  const clearNewOrderCount = useCallback(() => setNewOrderCount(0), []);

  return (
    <OrderContext.Provider value={{
      orders, menuItems, categories,
      updateOrderStatus, addMenuItem, updateMenuItem, deleteMenuItem, toggleMenuItemAvailability,
      addCategory, updateCategory, deleteCategory,
      newOrderCount, clearNewOrderCount,
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders(): OrderContextType {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
}
