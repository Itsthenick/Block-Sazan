import { jalaliFromDb } from '@/lib/jalali';
import type { SiteSettings } from '@/lib/db';

const SOCIALS: [keyof SiteSettings & string, string][] = [
  ['instagram', '📷 اینستاگرام'],
  ['telegram', '✈ تلگرام'],
  ['whatsapp', '💬 واتساپ'],
  ['bale', '🟦 بله'],
  ['rubika', '🔵 روبیکا'],
];

/** Only allow http(s) links from the DB (blocks javascript: URLs). */
function safeHref(v: string | null | undefined) {
  return v && /^https?:\/\//i.test(v.trim()) ? v.trim() : null;
}

export default function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="premium-footer">
      <div className="footer-glow"></div>
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2>بلوک سازان</h2>
            <p>
              تولید و فروش انواع بلوک ساختمانی با کیفیت بالا، ارسال سریع و پشتیبانی کامل پروژه‌های ساختمانی.
            </p>
          </div>

          <div>
            <h3>شبکه های اجتماعی</h3>
            {SOCIALS.map(([key, label]) => {
              const href = safeHref(settings[key] as string | null);
              return href ? (
                <a key={key} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ) : null;
            })}
          </div>

          <div>
            <h3>ارتباط با ما</h3>
            <p>📍 تبریز</p>
            {settings.phone && <p>📞 {settings.phone}</p>}
            {settings.email && <p>✉ {settings.email}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 تمامی حقوق محفوظ است</span>
          <span>آخرین بروزرسانی: {jalaliFromDb(settings.last_updated)}</span>
          <a href="https://noxfolio.ir" target="_blank" rel="noopener noreferrer">
            طراحی و توسعه توسط noxfolio.ir
          </a>
        </div>
      </div>
    </footer>
  );
}
