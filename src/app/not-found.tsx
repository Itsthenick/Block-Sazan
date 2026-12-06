import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import BlockSection from '@/components/site/BlockSection';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <SiteShell withCta={false}>
      <section className="wrap lost">
        <div className="on-dark" style={{ width: 'min(320px, 70%)', margin: '0 auto 24px', padding: 20, background: 'var(--concrete)', borderRadius: 2 }}>
          <BlockSection />
        </div>
        <div className="num">۴۰۴</div>
        <h1 style={{ fontSize: '1.6rem', marginTop: 8 }}>این صفحه پیدا نشد</h1>
        <p className="muted">آدرس را دوباره بررسی کنید. ممکن است صفحه حذف یا جابه‌جا شده باشد.</p>
        <div className="actions">
          <Link href="/" className="btn btn--primary">بازگشت به صفحه اصلی</Link>
          <Link href="/products" className="btn btn--line">مشاهده محصولات</Link>
        </div>
      </section>
    </SiteShell>
  );
}
