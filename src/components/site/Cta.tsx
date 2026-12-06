import { PhoneIcon } from './Icons';
import { safeHref, telHref } from '@/lib/format';
import type { SiteSettings } from '@/lib/db';

export default function Cta({ settings: s }: { settings: SiteSettings }) {
  const tel = telHref(s.phone);
  const wa = safeHref(s.whatsapp);
  if (!tel && !wa) return null;

  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap">
        <div>
          <h2 id="cta-title">قیمت روز و زمان ارسال را از خود کارخانه بپرسید</h2>
          <p>برای هر پروژه، تعداد و آدرس تحویل را بگویید تا قیمت دقیق اعلام شود.</p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {tel && (
            <a href={tel} className="btn btn--light">
              <PhoneIcon />
              <span dir="ltr">{s.phone}</span>
            </a>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              پیام در واتساپ
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
