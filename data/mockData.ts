import {
  Order,
  MenuItem,
  Category,
  Customer,
  DailySales,
  WeeklySales,
  HourlySales,
  TopMenuItem,
  CafeSettings,
} from '@/types';

// ============================
// MOCK ORDERS
// ============================
export const mockOrders: Order[] = [
  {
    id: 'ord-001',
    orderNumber: '#1001',
    tableNumber: 5,
    customerName: 'Aarav Sharma',
    customerPhone: '+91 98765 43210',
    items: [
      { id: 'oi-1', menuItemId: 'mi-1', name: 'Cappuccino', price: 180, quantity: 2, image: '' },
      { id: 'oi-2', menuItemId: 'mi-5', name: 'Margherita Pizza', price: 450, quantity: 1, image: '' },
    ],
    totalAmount: 810,
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 60000),
    updatedAt: new Date(Date.now() - 2 * 60000),
    specialInstructions: 'Extra cheese on pizza',
    isNew: true,
  },
  {
    id: 'ord-002',
    orderNumber: '#1002',
    tableNumber: 3,
    customerName: 'Priya Nair',
    customerPhone: '+91 91234 56789',
    items: [
      { id: 'oi-3', menuItemId: 'mi-3', name: 'Classic Burger', price: 320, quantity: 2, image: '' },
      { id: 'oi-4', menuItemId: 'mi-8', name: 'Cold Coffee', price: 220, quantity: 2, image: '' },
    ],
    totalAmount: 1080,
    status: 'preparing',
    createdAt: new Date(Date.now() - 15 * 60000),
    updatedAt: new Date(Date.now() - 10 * 60000),
  },
  {
    id: 'ord-003',
    orderNumber: '#1003',
    tableNumber: 7,
    customerName: 'Rohan Mehta',
    customerPhone: '+91 87654 32109',
    items: [
      { id: 'oi-5', menuItemId: 'mi-2', name: 'Espresso', price: 120, quantity: 1, image: '' },
      { id: 'oi-6', menuItemId: 'mi-12', name: 'Chocolate Brownie', price: 180, quantity: 2, image: '' },
    ],
    totalAmount: 480,
    status: 'ready',
    createdAt: new Date(Date.now() - 30 * 60000),
    updatedAt: new Date(Date.now() - 5 * 60000),
  },
  {
    id: 'ord-004',
    orderNumber: '#1004',
    tableNumber: 2,
    customerName: 'Sneha Patel',
    customerPhone: '+91 76543 21098',
    items: [
      { id: 'oi-7', menuItemId: 'mi-6', name: 'BBQ Chicken Pizza', price: 520, quantity: 1, image: '' },
      { id: 'oi-8', menuItemId: 'mi-9', name: 'Lemonade', price: 150, quantity: 3, image: '' },
    ],
    totalAmount: 970,
    status: 'served',
    createdAt: new Date(Date.now() - 60 * 60000),
    updatedAt: new Date(Date.now() - 40 * 60000),
  },
  {
    id: 'ord-005',
    orderNumber: '#1005',
    tableNumber: 9,
    customerName: 'Vikram Singh',
    customerPhone: '+91 65432 10987',
    items: [
      { id: 'oi-9', menuItemId: 'mi-4', name: 'Veggie Burger', price: 280, quantity: 1, image: '' },
      { id: 'oi-10', menuItemId: 'mi-1', name: 'Cappuccino', price: 180, quantity: 1, image: '' },
      { id: 'oi-11', menuItemId: 'mi-13', name: 'Cheesecake', price: 220, quantity: 1, image: '' },
    ],
    totalAmount: 680,
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60000),
    updatedAt: new Date(Date.now() - 5 * 60000),
    specialInstructions: 'No onions in burger',
  },
  {
    id: 'ord-006',
    orderNumber: '#1006',
    tableNumber: 1,
    customerName: 'Ananya Reddy',
    customerPhone: '+91 54321 09876',
    items: [
      { id: 'oi-12', menuItemId: 'mi-10', name: 'Mango Shake', price: 200, quantity: 2, image: '' },
      { id: 'oi-13', menuItemId: 'mi-14', name: 'Club Sandwich', price: 300, quantity: 2, image: '' },
    ],
    totalAmount: 1000,
    status: 'preparing',
    createdAt: new Date(Date.now() - 20 * 60000),
    updatedAt: new Date(Date.now() - 12 * 60000),
  },
  {
    id: 'ord-007',
    orderNumber: '#1007',
    tableNumber: 6,
    customerName: 'Karan Joshi',
    customerPhone: '+91 43210 98765',
    items: [
      { id: 'oi-14', menuItemId: 'mi-7', name: 'Pepperoni Pizza', price: 540, quantity: 1, image: '' },
      { id: 'oi-15', menuItemId: 'mi-11', name: 'Strawberry Shake', price: 200, quantity: 1, image: '' },
    ],
    totalAmount: 740,
    status: 'served',
    createdAt: new Date(Date.now() - 90 * 60000),
    updatedAt: new Date(Date.now() - 60 * 60000),
  },
  {
    id: 'ord-008',
    orderNumber: '#1008',
    tableNumber: 4,
    customerName: 'Meera Krishnan',
    customerPhone: '+91 32109 87654',
    items: [
      { id: 'oi-16', menuItemId: 'mi-15', name: 'Greek Salad', price: 260, quantity: 1, image: '' },
      { id: 'oi-17', menuItemId: 'mi-1', name: 'Cappuccino', price: 180, quantity: 1, image: '' },
    ],
    totalAmount: 440,
    status: 'ready',
    createdAt: new Date(Date.now() - 25 * 60000),
    updatedAt: new Date(Date.now() - 8 * 60000),
  },
];

// ============================
// MOCK MENU ITEMS
// ============================
export const mockMenuItems: MenuItem[] = [
  {
    id: 'mi-1', name: 'Cappuccino', description: 'Rich espresso with steamed milk foam', category: 'Coffee',
    price: 180, image: '', isAvailable: true, isPopular: true, preparationTime: 5,
    tags: ['hot', 'coffee'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-2', name: 'Espresso', description: 'Double shot of premium Arabica espresso', category: 'Coffee',
    price: 120, image: '', isAvailable: true, isPopular: true, preparationTime: 3,
    tags: ['hot', 'strong'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-3', name: 'Classic Beef Burger', description: 'Juicy beef patty with lettuce, tomato, cheese & special sauce', category: 'Burgers',
    price: 320, image: '', isAvailable: true, isPopular: true, preparationTime: 12,
    tags: ['bestseller'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-4', name: 'Veggie Burger', description: 'Crispy plant-based patty with avocado & fresh veggies', category: 'Burgers',
    price: 280, image: '', isAvailable: true, isPopular: false, preparationTime: 10,
    tags: ['vegetarian'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-5', name: 'Margherita Pizza', description: 'Classic tomato base, mozzarella, fresh basil', category: 'Pizza',
    price: 450, image: '', isAvailable: true, isPopular: true, preparationTime: 20,
    tags: ['vegetarian', 'bestseller'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-6', name: 'BBQ Chicken Pizza', description: 'Smoky BBQ sauce, tender chicken, caramelized onions', category: 'Pizza',
    price: 520, image: '', isAvailable: true, isPopular: true, preparationTime: 22,
    tags: ['chicken'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-7', name: 'Pepperoni Pizza', description: 'Generous pepperoni on rich tomato sauce with extra cheese', category: 'Pizza',
    price: 540, image: '', isAvailable: true, isPopular: false, preparationTime: 22,
    tags: [], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-8', name: 'Cold Coffee', description: 'Chilled coffee blend with whipped cream', category: 'Coffee',
    price: 220, image: '', isAvailable: true, isPopular: true, preparationTime: 5,
    tags: ['cold', 'sweet'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-9', name: 'Fresh Lemonade', description: 'Freshly squeezed lemon with mint and soda', category: 'Drinks',
    price: 150, image: '', isAvailable: true, isPopular: false, preparationTime: 5,
    tags: ['cold', 'refreshing'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-10', name: 'Mango Shake', description: 'Thick Alphonso mango shake with cream', category: 'Drinks',
    price: 200, image: '', isAvailable: true, isPopular: true, preparationTime: 7,
    tags: ['sweet', 'cold'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-11', name: 'Strawberry Shake', description: 'Fresh strawberry blended with creamy milk', category: 'Drinks',
    price: 200, image: '', isAvailable: false, isPopular: false, preparationTime: 7,
    tags: ['sweet', 'cold'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-12', name: 'Chocolate Brownie', description: 'Warm dark chocolate brownie with vanilla ice cream', category: 'Desserts',
    price: 180, image: '', isAvailable: true, isPopular: true, preparationTime: 8,
    tags: ['sweet', 'warm'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-13', name: 'New York Cheesecake', description: 'Creamy classic cheesecake with berry compote', category: 'Desserts',
    price: 220, image: '', isAvailable: true, isPopular: false, preparationTime: 5,
    tags: ['sweet', 'cold'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-14', name: 'Club Sandwich', description: 'Triple-decker with chicken, bacon, egg & fresh veggies', category: 'Sandwiches',
    price: 300, image: '', isAvailable: true, isPopular: false, preparationTime: 10,
    tags: ['chicken'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-15', name: 'Greek Salad', description: 'Crisp lettuce, olives, feta, tomatoes, cucumber', category: 'Salads',
    price: 260, image: '', isAvailable: true, isPopular: false, preparationTime: 8,
    tags: ['healthy', 'vegetarian'], createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: 'mi-16', name: 'Masala Chai', description: 'Aromatic Indian spiced tea with ginger', category: 'Tea',
    price: 80, image: '', isAvailable: true, isPopular: true, preparationTime: 5,
    tags: ['hot', 'spicy'], createdAt: new Date(), updatedAt: new Date(),
  },
];

// ============================
// MOCK CATEGORIES
// ============================
export const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Coffee', description: 'Hot & cold coffee beverages', icon: '☕', itemCount: 4, color: '#B45309', isActive: true },
  { id: 'cat-2', name: 'Pizza', description: 'Stone-baked Italian pizzas', icon: '🍕', itemCount: 3, color: '#DC2626', isActive: true },
  { id: 'cat-3', name: 'Burgers', description: 'Gourmet burgers & sliders', icon: '🍔', itemCount: 2, color: '#D97706', isActive: true },
  { id: 'cat-4', name: 'Desserts', description: 'Sweet treats & desserts', icon: '🍰', itemCount: 2, color: '#DB2777', isActive: true },
  { id: 'cat-5', name: 'Drinks', description: 'Fresh juices, shakes & sodas', icon: '🥤', itemCount: 3, color: '#059669', isActive: true },
  { id: 'cat-6', name: 'Sandwiches', description: 'Artisan sandwiches & wraps', icon: '🥪', itemCount: 1, color: '#7C3AED', isActive: true },
  { id: 'cat-7', name: 'Salads', description: 'Fresh & healthy salads', icon: '🥗', itemCount: 1, color: '#16A34A', isActive: true },
  { id: 'cat-8', name: 'Tea', description: 'Artisan teas & infusions', icon: '🍵', itemCount: 1, color: '#0891B2', isActive: true },
];

// ============================
// MOCK CUSTOMERS
// ============================
export const mockCustomers: Customer[] = [
  { id: 'cust-1', name: 'Aarav Sharma', phone: '+91 98765 43210', email: 'aarav@example.com', totalOrders: 12, totalSpent: 7820, lastOrderDate: new Date(Date.now() - 2 * 60000), orderHistory: ['ord-001'], createdAt: new Date('2024-01-15') },
  { id: 'cust-2', name: 'Priya Nair', phone: '+91 91234 56789', email: 'priya@example.com', totalOrders: 8, totalSpent: 5640, lastOrderDate: new Date(Date.now() - 15 * 60000), orderHistory: ['ord-002'], createdAt: new Date('2024-02-20') },
  { id: 'cust-3', name: 'Rohan Mehta', phone: '+91 87654 32109', email: 'rohan@example.com', totalOrders: 15, totalSpent: 10250, lastOrderDate: new Date(Date.now() - 30 * 60000), orderHistory: ['ord-003'], createdAt: new Date('2024-01-10') },
  { id: 'cust-4', name: 'Sneha Patel', phone: '+91 76543 21098', totalOrders: 5, totalSpent: 3150, lastOrderDate: new Date(Date.now() - 60 * 60000), orderHistory: ['ord-004'], createdAt: new Date('2024-03-05') },
  { id: 'cust-5', name: 'Vikram Singh', phone: '+91 65432 10987', email: 'vikram@example.com', totalOrders: 20, totalSpent: 14800, lastOrderDate: new Date(Date.now() - 5 * 60000), orderHistory: ['ord-005'], createdAt: new Date('2023-12-01') },
  { id: 'cust-6', name: 'Ananya Reddy', phone: '+91 54321 09876', email: 'ananya@example.com', totalOrders: 7, totalSpent: 4200, lastOrderDate: new Date(Date.now() - 20 * 60000), orderHistory: ['ord-006'], createdAt: new Date('2024-02-14') },
  { id: 'cust-7', name: 'Karan Joshi', phone: '+91 43210 98765', totalOrders: 3, totalSpent: 1950, lastOrderDate: new Date(Date.now() - 90 * 60000), orderHistory: ['ord-007'], createdAt: new Date('2024-04-01') },
  { id: 'cust-8', name: 'Meera Krishnan', phone: '+91 32109 87654', email: 'meera@example.com', totalOrders: 11, totalSpent: 6820, lastOrderDate: new Date(Date.now() - 25 * 60000), orderHistory: ['ord-008'], createdAt: new Date('2024-01-28') },
];

// ============================
// ANALYTICS DATA
// ============================
export const dailySalesData: DailySales[] = [
  { date: 'Jun 1', revenue: 8200, orders: 34 },
  { date: 'Jun 2', revenue: 9400, orders: 41 },
  { date: 'Jun 3', revenue: 7800, orders: 29 },
  { date: 'Jun 4', revenue: 11200, orders: 48 },
  { date: 'Jun 5', revenue: 9800, orders: 43 },
  { date: 'Jun 6', revenue: 13500, orders: 57 },
  { date: 'Jun 7', revenue: 14200, orders: 62 },
  { date: 'Jun 8', revenue: 10400, orders: 45 },
  { date: 'Jun 9', revenue: 8900, orders: 37 },
  { date: 'Jun 10', revenue: 9600, orders: 42 },
  { date: 'Jun 11', revenue: 10800, orders: 46 },
  { date: 'Jun 12', revenue: 12100, orders: 53 },
  { date: 'Jun 13', revenue: 14800, orders: 64 },
  { date: 'Jun 14', revenue: 15600, orders: 68 },
  { date: 'Jun 15', revenue: 11200, orders: 49 },
  { date: 'Jun 16', revenue: 9400, orders: 40 },
  { date: 'Jun 17', revenue: 10200, orders: 44 },
  { date: 'Jun 18', revenue: 11900, orders: 51 },
  { date: 'Jun 19', revenue: 13400, orders: 58 },
  { date: 'Jun 20', revenue: 6200, orders: 27 },
];

export const weeklySalesData: WeeklySales[] = [
  { week: 'Week 1', revenue: 68400, orders: 294 },
  { week: 'Week 2', revenue: 74200, orders: 318 },
  { week: 'Week 3', revenue: 81600, orders: 352 },
  { week: 'Week 4', revenue: 79800, orders: 341 },
];

export const hourlySalesData: HourlySales[] = [
  { hour: '8AM', orders: 12 },
  { hour: '9AM', orders: 28 },
  { hour: '10AM', orders: 35 },
  { hour: '11AM', orders: 42 },
  { hour: '12PM', orders: 68 },
  { hour: '1PM', orders: 75 },
  { hour: '2PM', orders: 52 },
  { hour: '3PM', orders: 38 },
  { hour: '4PM', orders: 45 },
  { hour: '5PM', orders: 58 },
  { hour: '6PM', orders: 72 },
  { hour: '7PM', orders: 85 },
  { hour: '8PM', orders: 64 },
  { hour: '9PM', orders: 41 },
  { hour: '10PM', orders: 18 },
];

export const topMenuItems: TopMenuItem[] = [
  { name: 'Margherita Pizza', orders: 284, revenue: 127800, category: 'Pizza' },
  { name: 'Cappuccino', orders: 342, revenue: 61560, category: 'Coffee' },
  { name: 'Classic Beef Burger', orders: 198, revenue: 63360, category: 'Burgers' },
  { name: 'BBQ Chicken Pizza', orders: 167, revenue: 86840, category: 'Pizza' },
  { name: 'Mango Shake', orders: 231, revenue: 46200, category: 'Drinks' },
  { name: 'Cold Coffee', orders: 189, revenue: 41580, category: 'Coffee' },
  { name: 'Chocolate Brownie', orders: 156, revenue: 28080, category: 'Desserts' },
];

// ============================
// DEFAULT SETTINGS
// ============================
export const defaultSettings: CafeSettings = {
  cafeName: 'BrewNest Café',
  primaryColor: '#F59E0B',
  secondaryColor: '#1E293B',
  preparationTime: 15,
  taxRate: 5,
  serviceCharge: 10,
  currency: '₹',
  address: '42 Connaught Place, New Delhi - 110001',
  phone: '+91 11 4321 9876',
  email: 'hello@brewnest.cafe',
  openingHours: '08:00',
  closingHours: '23:00',
  isAcceptingOrders: true,
};
