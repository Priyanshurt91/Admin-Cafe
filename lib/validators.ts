import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const menuItemSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80, 'Name too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(300, 'Description too long'),
  category: z.enum(['Coffee', 'Tea', 'Pizza', 'Burgers', 'Desserts', 'Drinks', 'Sandwiches', 'Salads', 'Breakfast', 'Specials']),
  price: z.number().min(1, 'Price must be greater than 0').max(10000, 'Price seems too high'),
  isAvailable: z.boolean(),
  preparationTime: z.number().min(1).max(120).optional(),
  image: z.string().optional(),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  description: z.string().max(200, 'Description too long').optional(),
  icon: z.string().min(1, 'Please select an icon'),
  color: z.string().min(4, 'Please select a color'),
});

export const settingsSchema = z.object({
  cafeName: z.string().min(2, 'Café name must be at least 2 characters').max(100),
  preparationTime: z.number().min(1).max(120),
  taxRate: z.number().min(0).max(50),
  serviceCharge: z.number().min(0).max(50),
  currency: z.string().min(1).max(5),
  address: z.string().max(300).optional(),
  phone: z.string().max(20).optional(),
  email: z.string().email().optional().or(z.literal('')),
  openingHours: z.string().optional(),
  closingHours: z.string().optional(),
  isAcceptingOrders: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type MenuItemFormData = z.infer<typeof menuItemSchema>;
export type CategoryFormData = z.infer<typeof categorySchema>;
export type SettingsFormData = z.infer<typeof settingsSchema>;
