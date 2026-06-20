'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, X, AlertCircle } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { Category, MenuCategory } from '@/types';
import { cn } from '@/lib/utils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { categorySchema, CategoryFormData } from '@/lib/validators';
import toast from 'react-hot-toast';

const ICONS = ['☕', '🍵', '🍕', '🍔', '🍰', '🥤', '🥪', '🥗', '🍳', '⭐', '🍜', '🌮', '🍣', '🍱', '🥘', '🫕', '🧁', '🍩'];
const COLORS = [
  '#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#6366f1',
];

function CategoryForm({ cat, onSubmit, onClose }: {
  cat?: Category;
  onSubmit: (data: CategoryFormData) => void;
  onClose: () => void;
}) {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: cat?.name ?? '',
      description: cat?.description ?? '',
      icon: cat?.icon ?? '☕',
      color: cat?.color ?? '#f59e0b',
    },
  });

  const selectedIcon = watch('icon');
  const selectedColor = watch('color');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 animate-slide-up">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-700">
          <h3 className="font-bold text-slate-900 dark:text-slate-100">{cat ? 'Edit Category' : 'Add Category'}</h3>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name *</label>
            <input {...register('name')} className="input" placeholder="e.g. Coffee" />
            {errors.name && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> {errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description</label>
            <input {...register('description')} className="input" placeholder="Brief description..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Icon</label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setValue('icon', icon)}
                  className={cn(
                    'w-9 h-9 rounded-xl text-lg flex items-center justify-center border-2 transition-all',
                    selectedIcon === icon
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 scale-110'
                      : 'border-transparent bg-slate-100 dark:bg-slate-700 hover:border-brand-300'
                  )}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Color</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setValue('color', color)}
                  className={cn(
                    'w-8 h-8 rounded-full border-2 transition-all',
                    selectedColor === color ? 'scale-125 border-white shadow-lg' : 'border-transparent hover:scale-110'
                  )}
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600">
            <p className="text-xs text-slate-500 mb-2">Preview</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: selectedColor + '20', border: `2px solid ${selectedColor}30` }}>
                {selectedIcon}
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm" style={{ color: selectedColor }}>
                  {watch('name') || 'Category Name'}
                </p>
                <p className="text-xs text-slate-500">{watch('description') || 'Description'}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">{cat ? 'Save Changes' : 'Add Category'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useOrders();
  const [showForm, setShowForm] = useState(false);
  const [editCat, setEditCat] = useState<Category | undefined>();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleSubmit = (data: CategoryFormData) => {
    if (editCat) {
      updateCategory(editCat.id, { ...data, name: data.name as MenuCategory });
      toast.success(`"${data.name}" updated!`);
    } else {
      addCategory({ ...data, name: data.name as MenuCategory, isActive: true });
      toast.success(`"${data.name}" category added!`);
    }
    setShowForm(false);
    setEditCat(undefined);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Category Management</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{categories.length} categories · {categories.filter(c => c.isActive).length} active</p>
        </div>
        <button onClick={() => { setEditCat(undefined); setShowForm(true); }} className="btn-primary">
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map(cat => (
          <div key={cat.id} className="card p-4 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: cat.color + '20', border: `2px solid ${cat.color}30` }}
              >
                {cat.icon}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { setEditCat(cat); setShowForm(true); }}
                  className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(cat.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100" style={{ color: cat.color }}>{cat.name}</h3>
            {cat.description && <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{cat.description}</p>}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500">{cat.itemCount} items</span>
              <span className={cn(
                'text-[10px] font-bold px-2 py-0.5 rounded-full',
                cat.isActive ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
              )}>
                {cat.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <CategoryForm
          cat={editCat}
          onSubmit={handleSubmit}
          onClose={() => { setShowForm(false); setEditCat(undefined); }}
        />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 animate-slide-up text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-950/40 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trash2 size={22} className="text-red-500" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Delete Category?</h3>
            <p className="text-sm text-slate-500 mb-4">Items in this category won&apos;t be deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => { deleteCategory(deleteConfirm); setDeleteConfirm(null); toast.success('Category deleted'); }} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
