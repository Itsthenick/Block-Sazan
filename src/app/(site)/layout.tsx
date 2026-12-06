import type { ReactNode } from 'react';
import '@/styles/site.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ScrollEffects from '@/components/ScrollEffects';
import { getSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function SiteLayout({ children }: { children: ReactNode }) {
  const settings = getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      {children}
      <SiteFooter settings={settings} />
      <ScrollEffects />
    </>
  );
}
