import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';
import { Empty } from '@/components/admin/Field';
import { Icons } from '@/components/admin/icons';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { db, type Category, type Product } from '@/lib/db';
import { toFa } from '@/lib/format';
import { uploadUrl } from '@/lib/uploads';
import { deleteProduct } from '../../actions/products';

export const metadata = { title: 'مدیریت محصولات' };

export default async function AdminProducts({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category_id?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const search = (sp.search ?? '').trim();
  const categoryFilter = parseInt(sp.category_id ?? '0', 10) || 0;
  const status = sp.status ?? '';

  const categories = db.prepare('SELECT * FROM categories ORDER BY name ASC').all() as Category[];

  let sql = `SELECT products.*, categories.name AS category_name
             FROM products LEFT JOIN categories ON products.category_id = categories.id WHERE 1 = 1`;
  const params: (string | number)[] = [];
  if (search) {
    sql += ' AND (products.title LIKE ? OR products.short_description LIKE ? OR products.dimensions LIKE ? OR categories.name LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like, like, like);
  }
  if (categoryFilter > 0) {
    sql += ' AND products.category_id = ?';
    params.push(categoryFilter);
  }
  if (status === 'active') sql += ' AND products.is_active = 1';
  if (status === 'inactive') sql += ' AND products.is_active = 0';
  sql += ' ORDER BY products.sort_order ASC, products.id DESC';

  const products = db.prepare(sql).all(...params) as Product[];

  const filtered = !!(search || categoryFilter || status);

  return (
    <>
      <AdminHeader
        title="محصولات"
        subtitle="محصولات نمایش داده‌شده در سایت را اضافه، ویرایش یا مخفی کنید."
        links={[{ href: '/admin/products/new', label: 'افزودن محصول', primary: true, icon: 'plus' }]}
      />

      <section className="a-card flush">
        <form method="GET" className="a-filter">
          <input type="search" name="search" placeholder="جستجوی نام، دسته‌بندی یا ابعاد…" defaultValue={search} aria-label="جستجو" />
          <select name="category_id" defaultValue={String(categoryFilter)} aria-label="دسته‌بندی">
            <option value="0">همه دسته‌بندی‌ها</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select name="status" defaultValue={status} aria-label="وضعیت">
            <option value="">همه وضعیت‌ها</option>
            <option value="active">فقط فعال‌ها</option>
            <option value="inactive">فقط غیرفعال‌ها</option>
          </select>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button type="submit" className="a-btn primary small">
              <Icons.search /> جستجو
            </button>
            {filtered && (
              <Link href="/admin/products" className="a-clear">
                حذف فیلتر
              </Link>
            )}
          </div>
        </form>

        {products.length > 0 ? (
          <>
            <div className="a-count">{toFa(products.length)} محصول</div>
            <div className="a-table-wrap">
              <table className="a-table">
                <thead>
                  <tr>
                    <th>محصول</th>
                    <th>ابعاد</th>
                    <th>وضعیت</th>
                    <th>ترتیب</th>
                    <th className="end">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const img = uploadUrl('products', p.main_image);
                    return (
                      <tr key={p.id} className="product-admin-card">
                        <td>
                          <div className="a-prod">
                            {img ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={img} alt="" className="a-thumb" />
                            ) : (
                              <span className="a-thumb-ph">
                                <Icons.images />
                              </span>
                            )}
                            <div>
                              <strong>{p.title}</strong>
                              <span>{p.category_name ?? 'بدون دسته‌بندی'}</span>
                            </div>
                          </div>
                        </td>
                        <td>{p.dimensions ? toFa(p.dimensions) : '—'}</td>
                        <td>
                          <div className="a-tile-meta">
                            <span className={`a-badge ${p.is_active ? 'on' : 'off'}`}>{p.is_active ? 'فعال' : 'مخفی'}</span>
                            {!!p.is_featured && <span className="a-badge star">منتخب</span>}
                          </div>
                        </td>
                        <td className="num">{toFa(p.sort_order)}</td>
                        <td className="end">
                          <div className="a-row-actions">
                            <Link href={`/admin/products/${p.id}`} className="a-icon-btn">
                              <Icons.edit /> <span className="lbl">ویرایش</span>
                            </Link>
                            <Link href={`/admin/products/${p.id}/images`} className="a-icon-btn" title="گالری تصاویر">
                              <Icons.images /> <span className="lbl">گالری</span>
                            </Link>
                            <ConfirmForm
                              action={deleteProduct.bind(null, p.id)}
                              title="حذف محصول"
                              message={`«${p.title}» همراه با تصاویرش برای همیشه حذف می‌شود.`}
                            >
                              <button type="submit" className="a-icon-btn danger delete-btn" aria-label={`حذف ${p.title}`}>
                                <Icons.trash />
                              </button>
                            </ConfirmForm>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : filtered ? (
          <Empty
            title="محصولی پیدا نشد"
            text="جستجو یا فیلترها را تغییر دهید."
            action={
              <Link href="/admin/products" className="a-btn ghost small">
                حذف فیلترها
              </Link>
            }
          />
        ) : (
          <Empty
            title="هنوز محصولی اضافه نشده"
            text="اولین محصول را اضافه کنید تا در سایت نمایش داده شود."
            action={
              <Link href="/admin/products/new" className="a-btn primary small">
                افزودن محصول
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}
