import type { ReactNode } from 'react';
import SiteShell from '@/components/site/SiteShell';

export const dynamic = 'force-dynamic';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
