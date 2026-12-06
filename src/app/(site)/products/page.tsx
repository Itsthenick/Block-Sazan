import Link from 'next/link';
import type { Metadata } from 'next';
import '@/styles/products.css';
import { db, type Category, type Product } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';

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
    FROM products
    LEFT JOIN categories ON categories.id = products.category_id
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

  return (
    <main className="products-page">
      <section className="products-hero">
        <div className="container">
          <h1>محصولات بلوک سازان</h1>
          <p>مشاهده و مقایسه انواع بلوک های ساختمانی تولیدی کارخانه</p>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <form method="GET" className="products-filter">
            <input type="text" name="search" placeholder="جستجو در محصولات..." defaultValue={search} />
            <select name="category" defaultValue={String(categoryId)}>
              <option value="0">همه دسته بندی ها</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button type="submit">جستجو</button>
          </form>

          <div className="products-count">{products.length} محصول یافت شد</div>

          <div className="products-grid">
            {products.length > 0 ? (
              products.map((product) => {
                const img = uploadUrl('products', product.main_image);
                return (
                  <div key={product.id} className="product-card reveal">
                    {img && (
                      <div className="product-image">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt={product.title} />
                      </div>
                    )}
                    {product.category_name && <span className="product-category">{product.category_name}</span>}
                    <h3>{product.title}</h3>
                    {product.short_description && <p>{product.short_description}</p>}
                    {product.dimensions && <div className="product-dimensions">ابعاد: {product.dimensions}</div>}
                    <Link href={`/product/${product.id}`} className="product-btn">
                      مشاهده جزئیات
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="empty-products">محصولی یافت نشد.</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
