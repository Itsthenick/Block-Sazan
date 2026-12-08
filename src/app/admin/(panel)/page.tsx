import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';
import { Card, Empty } from '@/components/admin/Field';
import { Icons } from '@/components/admin/icons';
import { getAdmin } from '@/lib/auth';
import { db, getSettings, type Product } from '@/lib/db';
import { toFa } from '@/lib/format';
import { jalaliFromDb } from '@/lib/jalali';
import { uploadUrl } from '@/lib/uploads';

export const metadata = { title: 'داشبورد مدیریت' };

const count = (sql: string) => (db.prepare(sql).get() as { n: number }).n;

export default async function DashboardPage() {
  const admin = await getAdmin();
  const s = getSettings();
  const has = (k: string) => !!(s[k] ?? '').toString().trim();

  const total = count('SELECT COUNT(*) n FROM products');
  const active = count('SELECT COUNT(*) n FROM products WHERE is_active = 1');
  const featured = count('SELECT COUNT(*) n FROM products WHERE is_featured = 1 AND is_active = 1');
  const categories = count('SELECT COUNT(*) n FROM categories');
  const sections = count('SELECT COUNT(*) n FROM homepage_sections WHERE is_active = 1');
  const recent = db
    .prepare(
      `SELECT products.*, categories.name AS category_name FROM products
       LEFT JOIN categories ON categories.id = products.category_id ORDER BY products.id DESC LIMIT 5`,
    )
    .all() as (Product & { category_name: string | null })[];

  const todo = [
    { done: has('logo'), label: 'لوگوی سایت را بارگذاری کنید', href: '/admin/settings' },
    { done: has('hero_image'), label: 'تصویر اصلی صفحه اول را انتخاب کنید', href: '/admin/settings' },
    { done: has('phone'), label: 'شماره تماس را وارد کنید', href: '/admin/settings' },
    { done: categories > 0, label: 'دست‌کم یک دسته‌بندی بسازید', href: '/admin/categories' },
    { done: active >= 3, label: 'دست‌کم سه محصول فعال اضافه کنید', href: '/admin/products/new' },
    { done: featured > 0, label: 'یک محصول را «منتخب» کنید', href: '/admin/products' },
    { done: has('about_text'), label: 'متن صفحه درباره ما را بنویسید', href: '/admin/about' },
  ];
  const doneCount = todo.filter((t) => t.done).length;
  const pct = Math.round((doneCount / todo.length) * 100);

  const stats = [
    { href: '/admin/products', icon: 'box', n: total, label: `محصول (${toFa(active)} فعال)` },
    { href: '/admin/categories', icon: 'tag', n: categories, label: 'دسته‌بندی' },
    { href: '/admin/homepage', icon: 'home', n: sections, label: 'بخش فعال صفحه اصلی' },
    { href: '/admin/products', icon: 'star', n: featured, label: 'محصول منتخب' },
  ] as const;

  return (
    <>
      <AdminHeader
        title={`سلام ${admin?.username ?? ''}`}
        subtitle={`آخرین تغییر سایت: ${toFa(jalaliFromDb(s.last_updated))}`}
        links={[{ href: '/admin/products/new', label: 'افزودن محصول', primary: true, icon: 'plus' }]}
      />

      <div className="a-stats">
        {stats.map((st) => {
          const Ico = Icons[st.icon];
          return (
            <Link key={st.label} href={st.href} className="a-stat">
              <span className="a-stat-ico">
                <Ico />
              </span>
              <div>
                <strong>{toFa(st.n)}</strong>
                <span>{st.label}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="a-dash">
        <Card title="آخرین محصولات" className="flush-head">
          {recent.length === 0 ? (
            <Empty
              title="هنوز محصولی ثبت نشده"
              text="اولین محصول را اضافه کنید تا در سایت نمایش داده شود."
              action={
                <Link href="/admin/products/new" className="a-btn primary small">
                  افزودن محصول
                </Link>
              }
            />
          ) : (
            <div className="a-stack">
              {recent.map((p) => {
                const img = uploadUrl('products', p.main_image);
                return (
                  <Link key={p.id} href={`/admin/products/${p.id}`} className="a-prod">
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt="" className="a-thumb" />
                    ) : (
                      <span className="a-thumb-ph">
                        <Icons.images />
                      </span>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong>{p.title}</strong>
                      <span>{p.category_name ?? 'بدون دسته‌بندی'}</span>
                    </div>
                    <span className={`a-badge ${p.is_active ? 'on' : 'off'}`}>{p.is_active ? 'فعال' : 'غیرفعال'}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>

        <div className="a-dash-col">
          <Card title="راه‌اندازی سایت" text={`${toFa(doneCount)} از ${toFa(todo.length)} مرحله انجام شده`}>
            <div className="a-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <i style={{ width: `${pct}%` }} />
            </div>
            <ul className="a-todo">
              {todo.map((t) => (
                <li key={t.label} className={t.done ? 'done' : ''}>
                  <Link href={t.href}>
                    <span className="tick">{t.done && <Icons.check />}</span>
                    <span>{t.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="دسترسی سریع">
            <div className="a-quick">
              <Link href="/admin/settings">
                <Icons.settings /> تنظیمات سایت
              </Link>
              <Link href="/admin/homepage">
                <Icons.home /> صفحه اصلی
              </Link>
              <Link href="/admin/about">
                <Icons.info /> درباره ما
              </Link>
              <Link href="/admin/admins">
                <Icons.users /> مدیران
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
