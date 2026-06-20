'use client';

import { useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Upload, AlertCircle } from 'lucide-react';
import { MenuItem, MenuCategory } from '@/types';
import { menuItemSchema, MenuItemFormData } from '@/lib/validators';
import { cn } from '@/lib/utils';

const CATEGORIES: MenuCategory[] = [
  'Coffee', 'Tea', 'Pizza', 'Burgers', 'Desserts', 'Drinks', 'Sandwiches', 'Salads', 'Breakfast', 'Specials',
];

interface MenuItemFormProps {
  item?: MenuItem;
  onSubmit: (data: MenuItemFormData & { image?: string }) => void;
  onClose: () => void;
}

export default function MenuItemForm({ item, onSubmit, onClose }: MenuItemFormProps) {
  const [previewImage, setPreviewImage] = useState<string>(item?.image ?? '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, control, formState: { errors, isSubmitting }, setValue } = useForm<MenuItemFormData>({
    resolver: zodResolver(menuItemSchema),
    defaultValues: {
      name: item?.name ?? '',
      description: item?.description ?? '',
      category: item?.category ?? 'Coffee',
      price: item?.price ?? 0,
      isAvailable: item?.isAvailable ?? true,
      preparationTime: item?.preparationTime ?? 10,
      image: item?.image ?? '',
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewImage(url);
    setValue('image', url);
  };

  const handleFormSubmit = (data: MenuItemFormData) => {
    onSubmit({ ...data, image: previewImage });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 animate-slide-up overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-700 flex-shrink-0">
          <h3 className="font-bold text-slate-900 dark:text-slate-100">{item ? 'Edit Menu Item' : 'Add New Item'}</h3>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-5">
          <form id="menu-item-form" onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Item Image</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'relative w-full h-36 rounded-xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center transition-colors',
                  previewImage
                    ? 'border-brand-300 dark:border-brand-700'
                    : 'border-slate-200 dark:border-slate-600 hover:border-brand-300 dark:hover:border-brand-700'
                )}
              >
                {previewImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover rounded-xl" />
                ) : (
                  <>
                    <Upload size={24} className="text-slate-400 mb-2" />
                    <p className="text-xs text-slate-500">Click to upload image</p>
                    <p className="text-[11px] text-slate-400">PNG, JPG up to 5MB</p>
                  </>
                )}
                {previewImage && (
                  <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="bg-white/90 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700">Change Image</div>
                  </div>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Item Name *</label>
              <input {...register('name')} className="input" placeholder="e.g. Cappuccino" />
              {errors.name && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> {errors.name.message}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description *</label>
              <textarea {...register('description')} rows={2} className="input resize-none" placeholder="Describe the item..." />
              {errors.description && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> {errors.description.message}</p>}
            </div>

            {/* Category & Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Category *</label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <select {...field} className="input">
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  )}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Price (₹) *</label>
                <input
                  {...register('price', { valueAsNumber: true })}
                  type="number"
                  min="0"
                  step="1"
                  className="input"
                  placeholder="0"
                />
                {errors.price && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> {errors.price.message}</p>}
              </div>
            </div>

            {/* Prep time & Availability */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Prep Time (min)</label>
                <input
                  {...register('preparationTime', { valueAsNumber: true })}
                  type="number"
                  min="1"
                  max="120"
                  className="input"
                  placeholder="10"
                />
              </div>
              <div className="flex flex-col">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Available</label>
                <Controller
                  name="isAvailable"
                  control={control}
                  render={({ field }) => (
                    <button
                      type="button"
                      onClick={() => field.onChange(!field.value)}
                      className={cn(
                        'h-[42px] rounded-xl text-sm font-semibold transition-colors border',
                        field.value
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                          : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800'
                      )}
                    >
                      {field.value ? '✓ Available' : '✗ Unavailable'}
                    </button>
                  )}
                />
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-slate-100 dark:border-slate-700 flex-shrink-0">
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button type="submit" form="menu-item-form" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? 'Saving...' : item ? 'Save Changes' : 'Add Item'}
          </button>
        </div>
      </div>
    </div>
  );
}
