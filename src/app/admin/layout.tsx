import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '@/styles/admin.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'پنل مدیریت', robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
