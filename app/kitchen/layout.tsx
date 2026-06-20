import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kitchen Display — BrewNest Café',
  description: 'Real-time kitchen order display board',
};

export default function KitchenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
