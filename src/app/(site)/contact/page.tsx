import type { Metadata } from 'next';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { safeHref, telHref } from '@/lib/format';
import Nl2br from '@/components/Nl2br';

export const metadata: Metadata = { title: 'تماس با ما | بلوک سازان' };

const MESSENGERS = [
  ['whatsapp', 'واتساپ'],
  ['telegram', 'تلگرام'],
  ['bale', 'بله'],
  ['rubika', 'روبیکا'],
  ['instagram', 'اینستاگرام'],
] as const;

export default function ContactPage() {
  const s = getSettings();
  const tel = telHref(s.phone);
  const links = MESSENGERS.map(([k, label]) => ({ label, href: safeHref(s[k]) })).filter((l) => l.href);
  const locationImage = uploadUrl('location', s.location_image);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>تماس با ما</h1>
          <p className="lead">برای قیمت، سفارش یا مشاوره انتخاب محصول، از هر راهی که راحت‌ترید پیام بدهید یا تماس بگیرید.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact">
          <div>
            <h2>تلفن و نشانی</h2>
            {s.phone &&
              (tel ? (
                <a href={tel} className="phone-big">{s.phone}</a>
              ) : (
                <span className="phone-big">{s.phone}</span>
              ))}
            <dl className="rows">
              {s.email && (
                <div>
                  <dt>ایمیل</dt>
                  <dd><a href={`mailto:${s.email}`}>{s.email}</a></dd>
                </div>
              )}
              {s.workshop_address && (
                <div>
                  <dt>نشانی کارگاه</dt>
                  <dd><Nl2br text={s.workshop_address} /></dd>
                </div>
              )}
              {!s.email && !s.workshop_address && (
                <div>
                  <dt>نشانی</dt>
                  <dd>تبریز</dd>
                </div>
              )}
            </dl>
          </div>

          {links.length > 0 && (
            <div>
              <h2>پیام‌رسان‌ها و شبکه‌های اجتماعی</h2>
              <nav className="rows" aria-label="پیام‌رسان‌ها">
                {links.map((l) => (
                  <a key={l.label} href={l.href!} target="_blank" rel="noopener noreferrer" className="row">
                    <span className="v">{l.label}</span>
                    <span className="k">باز کردن</span>
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>

        {locationImage && (
          <div className="wrap location">
            <h2 style={{ marginBottom: 16 }}>موقعیت کارگاه</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={locationImage} alt="موقعیت کارگاه" loading="lazy" decoding="async" />
          </div>
        )}
      </section>
    </>
  );
}
