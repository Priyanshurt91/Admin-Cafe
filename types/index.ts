// ============================================================
// CORE TYPES FOR CAFÉ ADMIN DASHBOARD
// ============================================================

// ------ Auth ------
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'owner';
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ------ Order ------
export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served';

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  specialInstructions?: string;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  tableNumber: number;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  specialInstructions?: string;
  isNew?: boolean;
}

// ------ Menu ------
export type MenuCategory =
  | 'Coffee'
  | 'Tea'
  | 'Pizza'
  | 'Burgers'
  | 'Desserts'
  | 'Drinks'
  | 'Sandwiches'
  | 'Salads'
  | 'Breakfast'
  | 'Specials';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  image: string;
  isAvailable: boolean;
  isPopular?: boolean;
  preparationTime?: number; // minutes
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ------ Category ------
export interface Category {
  id: string;
  name: MenuCategory;
  description?: string;
  icon: string;
  itemCount: number;
  color: string;
  isActive: boolean;
}

// ------ Customer ------
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: Date;
  orderHistory: string[]; // order IDs
  createdAt: Date;
}

// ------ Analytics ------
export interface DailySales {
  date: string;
  revenue: number;
  orders: number;
}

export interface WeeklySales {
  week: string;
  revenue: number;
  orders: number;
}

export interface HourlySales {
  hour: string;
  orders: number;
}

export interface TopMenuItem {
  name: string;
  orders: number;
  revenue: number;
  category: string;
}

export interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  dailySales: DailySales[];
  weeklySales: WeeklySales[];
  hourlySales: HourlySales[];
  topItems: TopMenuItem[];
  revenueGrowth: number;
  orderGrowth: number;
}

// ------ Settings ------
export interface CafeSettings {
  cafeName: string;
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  preparationTime: number; // minutes
  taxRate: number; // percentage
  serviceCharge: number; // percentage
  currency: string;
  address?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  closingHours?: string;
  isAcceptingOrders: boolean;
}

// ------ Dashboard Stats ------
export interface DashboardStats {
  todayOrders: number;
  todayRevenue: number;
  pendingOrders: number;
  preparingOrders: number;
  readyOrders: number;
  servedOrders: number;
  revenueChange: number;
  ordersChange: number;
}

// ------ Notification ------
export interface Notification {
  id: string;
  type: 'new_order' | 'order_ready' | 'low_stock' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

// ------ Form Types ------
export interface LoginFormData {
  email: string;
  password: string;
}

export interface MenuItemFormData {
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  isAvailable: boolean;
  preparationTime?: number;
  image?: string;
}

export interface CategoryFormData {
  name: string;
  description?: string;
  icon: string;
  color: string;
}
