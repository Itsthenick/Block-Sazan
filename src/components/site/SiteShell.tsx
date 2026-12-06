import Link from 'next/link';
import type { ReactNode } from 'react';
import '@fontsource-variable/vazirmatn/index.css';
import '@fontsource-variable/noto-kufi-arabic/index.css';
import '@/styles/site.css';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { jalaliFromDb } from '@/lib/jalali';
import { safeHref, telHref } from '@/lib/format';
import SiteNav from './SiteNav';
import Cta from './Cta';
import { PhoneIcon } from './Icons';

const SOCIALS = [
  ['instagram', 'اینستاگرام'],
  ['telegram', 'تلگرام'],
  ['whatsapp', 'واتساپ'],
  ['bale', 'بله'],
  ['rubika', 'روبیکا'],
] as const;

export default function SiteShell({ children, withCta = true }: { children: ReactNode; withCta?: boolean }) {
  const s = getSettings();
  const logo = uploadUrl('logo', s.logo);
  const tel = telHref(s.phone);

  return (
    <div className="site">
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="بلوک سازان، صفحه اصلی">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {logo ? <img src={logo} alt="" width={44} height={44} /> : <span className="brand-mark" aria-hidden="true" />}
            <span>بلوک سازان</span>
          </Link>

          <SiteNav tel={tel} phone={s.phone} />

          {tel && (
            <a href={tel} className="btn btn--primary header-cta">
              <PhoneIcon />
              <span dir="ltr">{s.phone}</span>
            </a>
          )}
        </div>
      </header>

      <main>{children}</main>

      {withCta && <Cta settings={s} />}

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h2>بلوک سازان</h2>
              <p className="small">
                {s.description || 'تولیدکننده انواع بلوک سبک و سنگین، آماده ارائه خدمات به سراسر کشور.'}
              </p>
            </div>

            <div>
              <h3>صفحه‌ها</h3>
              <ul>
                <li><Link href="/products">محصولات</Link></li>
                <li><Link href="/about">درباره ما</Link></li>
                <li><Link href="/contact">تماس با ما</Link></li>
              </ul>
            </div>

            <div>
              <h3>تماس</h3>
              <ul>
                {s.phone && <li><a href={tel ?? undefined} dir="ltr">{s.phone}</a></li>}
                {s.email && <li><a href={`mailto:${s.email}`}>{s.email}</a></li>}
                {SOCIALS.map(([k, label]) => {
                  const href = safeHref(s[k]);
                  return href ? (
                    <li key={k}>
                      <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} بلوک سازان</span>
            <span>آخرین بروزرسانی محصولات: {jalaliFromDb(s.last_updated)}</span>
            <span>
              <a href="https://noxfolio.ir" target="_blank" rel="noopener noreferrer">طراحی و توسعه: noxfolio.ir</a>
              {'  '}
              <a href="/admin/login">ورود مدیر</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
