import Link from 'next/link';
import { getAdmin } from '@/lib/auth';
import { logoutAction } from '../actions/auth';

export const metadata = { title: 'داشبورد مدیریت' };

const CARDS = [
  { href: '/admin/products', title: 'محصولات', text: 'مدیریت محصولات سایت' },
  { href: '/admin/categories', title: 'دسته بندی ها', text: 'مدیریت دسته بندی محصولات' },
  { href: '/admin/settings', title: 'تنظیمات سایت', text: 'مدیریت اطلاعات کلی سایت' },
  { href: '/admin/admins', title: 'مدیریت مدیران', text: 'افزودن و حذف مدیران پنل' },
  { href: '/admin/homepage', title: 'مدیریت صفحه اصلی', text: 'مدیریت بخش‌های تصویری و متنی صفحه اصلی' },
  { href: '/admin/about', title: 'مدیریت درباره ما', text: 'ویرایش محتوای صفحه درباره ما' },
];

export default async function DashboardPage() {
  const admin = await getAdmin();
  return (
    <>
      <div className="dashboard-header">
        <div>
          <h2>پنل مدیریت</h2>
          <p>خوش آمدید {admin?.username}</p>
        </div>
        <div className="header-actions">
          <a href="/" className="btn small-btn">
            مشاهده سایت
          </a>
          <form action={logoutAction}>
            <button type="submit" className="btn small-btn">
              خروج
            </button>
          </form>
        </div>
      </div>

      <div className="cards">
        {CARDS.map((c) => (
          <Link key={c.href} href={c.href} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
