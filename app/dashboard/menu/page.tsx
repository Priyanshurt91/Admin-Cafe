'use client';

import { useState, useMemo } from 'react';
import { Plus, Search, Grid, List, Pencil, Trash2, ToggleLeft, ToggleRight, Clock, Tag, Star } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { MenuItem, MenuCategory } from '@/types';
import { MenuItemFormData } from '@/lib/validators';
import MenuItemForm from '@/components/menu/MenuItemForm';
import { cn, formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';

const CATEGORY_ICONS: Record<string, string> = {
  Coffee: '☕', Tea: '🍵', Pizza: '🍕', Burgers: '🍔', Desserts: '🍰',
  Drinks: '🥤', Sandwiches: '🥪', Salads: '🥗', Breakfast: '🍳', Specials: '⭐',
};

const PLACEHOLDER_IMAGES: Record<string, string> = {
  Coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop',
  Tea: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
  Pizza: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
  Burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  Desserts: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
  Drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
  Sandwiches: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
  Salads: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
  Breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop',
  Specials: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
};

export default function MenuPage() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, toggleMenuItemAvailability } = useOrders();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | undefined>();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<MenuCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(menuItems.map(i => i.category)));
    return cats;
  }, [menuItems]);

  const filtered = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesSearch = !search.trim() || item.name.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [menuItems, categoryFilter, search]);

  const handleFormSubmit = (data: MenuItemFormData & { image?: string }) => {
    if (editItem) {
      updateMenuItem(editItem.id, { ...data, image: data.image ?? editItem.image });
      toast.success(`"${data.name}" updated!`);
    } else {
      addMenuItem({
        ...data,
        image: data.image || PLACEHOLDER_IMAGES[data.category] || '',
        isPopular: false,
        tags: [],
      });
      toast.success(`"${data.name}" added to menu!`);
    }
    setShowForm(false);
    setEditItem(undefined);
  };

  const handleDelete = (id: string) => {
    deleteMenuItem(id);
    setDeleteConfirm(null);
    toast.success('Item deleted');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Menu Management</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{menuItems.length} items · {menuItems.filter(i => i.isAvailable).length} available</p>
        </div>
        <div className="sm:ml-auto flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items..." className="input pl-9 h-9 w-48" />
          </div>
          <button onClick={() => setViewMode(v => v === 'grid' ? 'list' : 'grid')} className="btn-secondary h-9 px-3">
            {viewMode === 'grid' ? <List size={15} /> : <Grid size={15} />}
          </button>
          <button onClick={() => { setEditItem(undefined); setShowForm(true); }} className="btn-primary h-9">
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setCategoryFilter('all')}
          className={cn(
            'px-3 py-1.5 rounded-xl text-xs font-semibold transition-all',
            categoryFilter === 'all'
              ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          )}
        >
          All ({menuItems.length})
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={cn(
              'px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5',
              categoryFilter === cat
                ? 'bg-brand-500 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
            )}
          >
            <span>{CATEGORY_ICONS[cat]}</span>
            {cat} ({menuItems.filter(i => i.category === cat).length})
          </button>
        ))}
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(item => (
            <MenuItemCard
              key={item.id}
              item={item}
              onEdit={() => { setEditItem(item); setShowForm(true); }}
              onDelete={() => setDeleteConfirm(item.id)}
              onToggle={() => { toggleMenuItemAvailability(item.id); toast.success(`${item.name} ${item.isAvailable ? 'disabled' : 'enabled'}`); }}
            />
          ))}
        </div>
      ) : (
        /* List View */
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wider">Item</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wider">Price</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wider hidden sm:table-cell">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr key={item.id} className={cn('border-b border-slate-100 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors', i % 2 === 0 ? '' : '')}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-700">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image || PLACEHOLDER_IMAGES[item.category] || ''}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={e => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGES[item.category] || ''; }}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</p>
                        <p className="text-xs text-slate-500 truncate max-w-[160px]">{item.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                      {CATEGORY_ICONS[item.category]} {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-slate-100">₹{item.price}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={cn(
                      'text-xs font-semibold px-2 py-1 rounded-lg',
                      item.isAvailable
                        ? 'bg-emerald-100 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400'
                        : 'bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400'
                    )}>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => toggleMenuItemAvailability(item.id)} className="p-1.5 text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-lg transition-colors" title="Toggle availability">
                        {item.isAvailable ? <ToggleRight size={16} className="text-emerald-500" /> : <ToggleLeft size={16} />}
                      </button>
                      <button onClick={() => { setEditItem(item); setShowForm(true); }} className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteConfirm(item.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-slate-400">No items found</div>
          )}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <MenuItemForm
          item={editItem}
          onSubmit={handleFormSubmit}
          onClose={() => { setShowForm(false); setEditItem(undefined); }}
        />
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 animate-slide-up">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-950/40 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trash2 size={22} className="text-red-500" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Delete Item?</h3>
              <p className="text-sm text-slate-500">This action cannot be undone.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItemCard({ item, onEdit, onDelete, onToggle }: {
  item: MenuItem;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
}) {
  const imgSrc = item.image || PLACEHOLDER_IMAGES[item.category] || '';
  return (
    <div className="card overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
      {/* Image */}
      <div className="relative h-36 bg-slate-100 dark:bg-slate-700">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={e => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGES[item.category] || ''; }}
        />
        {/* Availability overlay */}
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
            <span className="text-white text-xs font-bold bg-red-500 px-2 py-1 rounded-lg">Unavailable</span>
          </div>
        )}
        {/* Popular badge */}
        {item.isPopular && (
          <div className="absolute top-2 left-2 bg-brand-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-lg flex items-center gap-0.5">
            <Star size={9} /> Popular
          </div>
        )}
        {/* Category badge */}
        <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-800/90 text-xs px-2 py-0.5 rounded-lg text-slate-700 dark:text-slate-300 font-medium backdrop-blur-sm">
          {CATEGORY_ICONS[item.category]} {item.category}
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-tight">{item.name}</h4>
          <span className="text-sm font-bold text-brand-600 dark:text-brand-400 flex-shrink-0">₹{item.price}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">{item.description}</p>

        {item.preparationTime && (
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <Clock size={11} /> {item.preparationTime} min prep
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={onToggle}
            className={cn(
              'flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
              item.isAvailable
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40'
                : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40'
            )}
          >
            {item.isAvailable ? 'Available' : 'Unavailable'}
          </button>
          <button onClick={onEdit} className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
            <Pencil size={14} />
          </button>
          <button onClick={onDelete} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
