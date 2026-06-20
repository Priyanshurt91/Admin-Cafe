'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Upload, Palette, Clock, Percent, Store, Phone, Mail, MapPin, ToggleLeft, ToggleRight } from 'lucide-react';
import { settingsSchema, SettingsFormData } from '@/lib/validators';
import { defaultSettings } from '@/data/mockData';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const TABS = ['General', 'Appearance', 'Operations', 'Contact'];

const THEME_COLORS = [
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Slate', value: '#475569' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('General');
  const [primaryColor, setPrimaryColor] = useState(defaultSettings.primaryColor);
  const [isAccepting, setIsAccepting] = useState(defaultSettings.isAcceptingOrders);
  const [logoPreview, setLogoPreview] = useState<string>('');

  const { register, handleSubmit, formState: { errors, isDirty, isSubmitting } } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      cafeName: defaultSettings.cafeName,
      preparationTime: defaultSettings.preparationTime,
      taxRate: defaultSettings.taxRate,
      serviceCharge: defaultSettings.serviceCharge,
      currency: defaultSettings.currency,
      address: defaultSettings.address,
      phone: defaultSettings.phone,
      email: defaultSettings.email,
      openingHours: defaultSettings.openingHours,
      closingHours: defaultSettings.closingHours,
      isAcceptingOrders: defaultSettings.isAcceptingOrders,
    },
  });

  const onSubmit = async (data: SettingsFormData) => {
    await new Promise(r => setTimeout(r, 600));
    toast.success('Settings saved successfully!');
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setLogoPreview(URL.createObjectURL(file));
  };

  return (
    <div className="space-y-5 animate-fade-in max-w-4xl">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Configure your café management preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 w-fit">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-all',
              activeTab === tab
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* General Tab */}
        {activeTab === 'General' && (
          <div className="card p-6 space-y-5">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Store size={18} className="text-brand-500" /> General Information
            </h3>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Café Name *</label>
              <input {...register('cafeName')} className="input max-w-md" placeholder="BrewNest Café" />
              {errors.cafeName && <p className="mt-1 text-xs text-red-500">{errors.cafeName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Currency Symbol</label>
              <input {...register('currency')} className="input w-24" placeholder="₹" />
            </div>

            {/* Accepting Orders Toggle */}
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Accept Orders</p>
                <p className="text-xs text-slate-500 mt-0.5">Toggle to pause/resume online ordering</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAccepting(a => !a)}
                className="flex items-center gap-2"
              >
                <span className={cn('text-xs font-semibold', isAccepting ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500')}>
                  {isAccepting ? 'Active' : 'Paused'}
                </span>
                {isAccepting
                  ? <ToggleRight size={28} className="text-emerald-500" />
                  : <ToggleLeft size={28} className="text-red-400" />
                }
              </button>
            </div>
          </div>
        )}

        {/* Appearance Tab */}
        {activeTab === 'Appearance' && (
          <div className="card p-6 space-y-6">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Palette size={18} className="text-brand-500" /> Branding & Appearance
            </h3>

            {/* Logo Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Café Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center overflow-hidden shadow-glow flex-shrink-0">
                  {logoPreview
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                    : <span className="text-2xl">☕</span>
                  }
                </div>
                <div>
                  <label className="btn-secondary cursor-pointer">
                    <Upload size={14} /> Upload Logo
                    <input type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
                  </label>
                  <p className="text-xs text-slate-500 mt-1">PNG or SVG, max 1MB</p>
                </div>
              </div>
            </div>

            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Brand Color</label>
              <div className="flex flex-wrap gap-3">
                {THEME_COLORS.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setPrimaryColor(color.value)}
                    className={cn(
                      'flex flex-col items-center gap-1.5 transition-all',
                    )}
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl border-3 transition-all',
                        primaryColor === color.value ? 'scale-125 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-800' : 'hover:scale-110'
                      )}
                      style={{
                        background: color.value,
                        borderColor: primaryColor === color.value ? color.value : 'transparent',
                      }}
                    />
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{color.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg" style={{ background: primaryColor }} />
                <span className="text-sm font-mono text-slate-600 dark:text-slate-400">{primaryColor}</span>
              </div>
            </div>
          </div>
        )}

        {/* Operations Tab */}
        {activeTab === 'Operations' && (
          <div className="card p-6 space-y-5">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Clock size={18} className="text-brand-500" /> Operations & Charges
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Default Preparation Time (min)
                </label>
                <div className="relative">
                  <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('preparationTime', { valueAsNumber: true })} type="number" min="1" max="120" className="input pl-9" />
                </div>
                {errors.preparationTime && <p className="mt-1 text-xs text-red-500">{errors.preparationTime.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Tax Rate (%)
                </label>
                <div className="relative">
                  <Percent size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('taxRate', { valueAsNumber: true })} type="number" min="0" max="50" step="0.5" className="input pl-9" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Service Charge (%)
                </label>
                <div className="relative">
                  <Percent size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('serviceCharge', { valueAsNumber: true })} type="number" min="0" max="50" step="0.5" className="input pl-9" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Opening Time</label>
                <input {...register('openingHours')} type="time" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Closing Time</label>
                <input {...register('closingHours')} type="time" className="input" />
              </div>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === 'Contact' && (
          <div className="card p-6 space-y-5">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Phone size={18} className="text-brand-500" /> Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('phone')} className="input pl-9" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input {...register('email')} type="email" className="input pl-9" placeholder="hello@cafe.com" />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Address</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-3 text-slate-400" />
                <textarea {...register('address')} rows={2} className="input pl-9 resize-none" placeholder="Full address..." />
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex items-center gap-3 sticky bottom-4">
          <button type="submit" disabled={isSubmitting} className="btn-primary shadow-glow">
            <Save size={16} />
            {isSubmitting ? 'Saving...' : 'Save Settings'}
          </button>
          {isDirty && <span className="text-xs text-slate-500">You have unsaved changes</span>}
        </div>
      </form>
    </div>
  );
}
