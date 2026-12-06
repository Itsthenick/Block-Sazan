import type { ReactNode } from 'react';
import '@/styles/site.css';

export const dynamic = 'force-dynamic';

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
