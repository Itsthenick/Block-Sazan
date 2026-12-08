'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { Icons } from './icons';

type Item = { href: string; label: string; icon: keyof typeof Icons; match?: string[] };
const GROUPS: { title: string; items: Item[] }[] = [
  { title: 'نمای کلی', items: [{ href: '/admin', label: 'داشبورد', icon: 'dashboard' }] },
  {
    title: 'محتوا',
    items: [
      { href: '/admin/products', label: 'محصولات', icon: 'box' },
      { href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: 'tag' },
      { href: '/admin/homepage', label: 'صفحه اصلی', icon: 'home', match: ['/admin/homepage', '/admin/homepage-content'] },
      { href: '/admin/about', label: 'درباره ما', icon: 'info' },
    ],
  },
  {
    title: 'سایت',
    items: [
      { href: '/admin/settings', label: 'تنظیمات سایت', icon: 'settings' },
      { href: '/admin/admins', label: 'مدیران', icon: 'users' },
    ],
  },
];

/** Sidebar + mobile drawer. `footer` is server-rendered (logout form) and passed in. */
export default function AdminNav({ footer, brand }: { footer: ReactNode; brand: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (it: Item) =>
    it.href === '/admin'
      ? path === '/admin'
      : (it.match ?? [it.href]).some((m) => path === m || path.startsWith(m + '/'));

  return (
    <>
      <button type="button" className="a-burger" aria-label="باز کردن منو" aria-expanded={open} onClick={() => setOpen(true)}>
        <Icons.menu />
      </button>
      {open && <div className="a-scrim" onClick={() => setOpen(false)} />}
      <aside className={`a-side ${open ? 'is-open' : ''}`} aria-label="منوی پنل">
        <div className="a-side-head">
          {brand}
          <button type="button" className="a-side-close" aria-label="بستن منو" onClick={() => setOpen(false)}>
            <Icons.close />
          </button>
        </div>
        <nav className="a-nav">
          {GROUPS.map((g) => (
            <div key={g.title} className="a-nav-group">
              <p className="a-nav-title">{g.title}</p>
              {g.items.map((it) => {
                const Ico = Icons[it.icon];
                const active = isActive(it);
                return (
                  <Link key={it.href} href={it.href} className={`a-nav-link ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                    <Ico />
                    {it.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="a-side-foot">{footer}</div>
      </aside>
    </>
  );
}
