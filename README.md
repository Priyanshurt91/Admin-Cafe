# BrewNest Café Admin Dashboard ☕

A premium, full-featured admin dashboard for a **QR-based café food ordering system** — built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

![Dashboard](https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1200&h=600&fit=crop)

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password login with protected routes |
| 📊 **Dashboard Overview** | 6 stat cards + 4 interactive charts |
| 📦 **Orders Management** | Live order cards with status workflow |
| 🔔 **Real-time Updates** | New orders every 30s with notification sound |
| 🍕 **Menu Management** | Add/edit/delete items with image upload |
| 🏷️ **Category Management** | Icon & color picker CRUD |
| 📈 **Analytics** | Revenue trends, best sellers, peak hours |
| 👥 **Customers** | Sortable table with order history |
| 👨‍🍳 **Kitchen Display** | Full-screen color-coded order board |
| ⚙️ **Settings** | Café config, branding, taxes, hours |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@brewnest.cafe | admin123 |
| Owner | owner@brewnest.cafe | owner123 |
| Staff | staff@brewnest.cafe | staff123 |

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Notifications**: react-hot-toast
- **State**: React Context API

## 📁 Project Structure

```
cafe-admin/
├── app/
│   ├── dashboard/          # Protected dashboard routes
│   │   ├── orders/
│   │   ├── menu/
│   │   ├── categories/
│   │   ├── analytics/
│   │   ├── customers/
│   │   └── settings/
│   ├── kitchen/            # Standalone kitchen display
│   └── login/
├── components/
│   ├── layout/             # Sidebar, Topbar
│   ├── dashboard/          # StatCard, Charts
│   ├── orders/             # OrderCard
│   └── menu/               # MenuItemForm
├── contexts/               # AuthContext, OrderContext
├── data/                   # Mock data
├── lib/                    # Utils, validators
└── types/                  # TypeScript types
```

## 📄 License

MIT © 2024 BrewNest Café Management System
