import type { ReactNode } from 'react';
import { requireAdmin } from '@/lib/auth';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <div className="container">{children}</div>;
}
