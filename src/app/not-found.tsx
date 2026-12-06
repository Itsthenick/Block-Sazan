import Link from 'next/link';
import '@/styles/site.css';
import '@/styles/not-found.css';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  const logo = uploadUrl('logo', getSettings().logo);
  return (
    <main className="error-page">
      <section className="error-card">
        <div className="error-logo">
          {logo ? (
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="لوگوی بلوک سازان" />
            </Link>
          ) : (
            <Link href="/" className="error-brand">
              بلوک سازان
            </Link>
          )}
        </div>

        <div className="block-icon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/favicon.png" alt="بلوک آبی" />
        </div>

        <h1 className="error-code">404</h1>
        <h2 className="error-title">صفحه مورد نظر پیدا نشد</h2>
        <p className="error-text">
          احتمالاً آدرس را اشتباه وارد کرده‌اید، صفحه حذف شده یا به آدرس دیگری منتقل شده است.
        </p>

        <div className="error-actions">
          <Link href="/" className="error-btn primary">
            بازگشت به صفحه اصلی
          </Link>
          <Link href="/products" className="error-btn secondary">
            مشاهده محصولات
          </Link>
        </div>

        <div className="error-footer">خطای ۴۰۴ — بلوک سازان</div>
      </section>
    </main>
  );
}
