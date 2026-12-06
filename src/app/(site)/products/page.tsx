import Link from 'next/link';
import type { Metadata } from 'next';
import { db, type Category, type Product } from '@/lib/db';
import { toFa } from '@/lib/format';
import ProductCard from '@/components/site/ProductCard';

export const metadata: Metadata = { title: 'محصولات | بلوک سازان' };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const search = (sp.search ?? '').trim();
  const categoryId = /^\d+$/.test(sp.category ?? '') ? Number(sp.category) : 0;

  const categories = db.prepare('SELECT id, name FROM categories ORDER BY name ASC').all() as Category[];

  let sql = `
    SELECT products.*, categories.name AS category_name
    FROM products LEFT JOIN categories ON categories.id = products.category_id
    WHERE products.is_active = 1`;
  const params: (string | number)[] = [];
  if (search) {
    sql += ` AND (products.title LIKE ? OR products.short_description LIKE ? OR products.description LIKE ?
             OR products.dimensions LIKE ? OR categories.name LIKE ?)`;
    const like = `%${search}%`;
    params.push(like, like, like, like, like);
  }
  if (categoryId > 0) {
    sql += ' AND products.category_id = ?';
    params.push(categoryId);
  }
  sql += ' ORDER BY products.sort_order ASC, products.id DESC';
  const products = db.prepare(sql).all(...params) as Product[];

  const href = (cat: number) => {
    const q = new URLSearchParams();
    if (cat) q.set('category', String(cat));
    if (search) q.set('search', search);
    const qs = q.toString();
    return qs ? `/products?${qs}` : '/products';
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>محصولات</h1>
          <p className="lead">مشخصات و تصویر همه بلوک‌هایی که تولید می‌کنیم. برای قیمت روز، روی هر محصول بزنید.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap">
          <div className="filters">
            <nav className="chips" aria-label="فیلتر دسته‌بندی">
              <Link href={href(0)} className="chip" aria-current={categoryId === 0}>
                همه
              </Link>
              {categories.map((c) => (
                <Link key={c.id} href={href(c.id)} className="chip" aria-current={categoryId === c.id}>
                  {c.name}
                </Link>
              ))}
            </nav>

            <form method="GET" className="search" role="search">
              {categoryId > 0 && <input type="hidden" name="category" value={categoryId} />}
              <input type="search" name="search" placeholder="جستجو در محصولات" defaultValue={search} aria-label="جستجو در محصولات" />
              <button type="submit">جستجو</button>
            </form>
          </div>

          <p className="result-count" aria-live="polite">
            {toFa(products.length)} محصول
          </p>

          {products.length > 0 ? (
            <div className="pgrid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>محصولی پیدا نشد</h3>
              <p className="muted">عبارت جستجو یا دسته‌بندی را تغییر دهید، یا فیلتر را بردارید.</p>
              <Link href="/products" className="btn btn--line">
                نمایش همه محصولات
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
