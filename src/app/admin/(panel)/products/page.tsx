import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { db, type Category, type Product } from '@/lib/db';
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

  return (
    <>
      <AdminHeader
        title="مدیریت محصولات"
        subtitle="محصولات سایت را از این بخش مدیریت کنید."
        links={[
          { href: '/admin/products/new', label: 'افزودن محصول' },
          { href: '/admin', label: 'داشبورد' },
        ]}
      />

      <div className="card filter-card">
        <form method="GET" className="admin-filter-form">
          <div className="input-group">
            <input type="text" name="search" placeholder="جستجوی محصول، دسته‌بندی یا ابعاد..." defaultValue={search} />
          </div>
          <div className="input-group">
            <select name="category_id" defaultValue={String(categoryFilter)}>
              <option value="0">همه دسته‌بندی‌ها</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <select name="status" defaultValue={status}>
              <option value="">همه وضعیت‌ها</option>
              <option value="active">فقط فعال‌ها</option>
              <option value="inactive">فقط غیرفعال‌ها</option>
            </select>
          </div>
          <button type="submit" className="btn filter-btn">
            جستجو
          </button>
          <Link href="/admin/products" className="clear-filter-btn">
            حذف فیلتر
          </Link>
        </form>
      </div>

      <div className="card table-card">
        <h3>لیست محصولات</h3>
        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((p) => {
              const img = uploadUrl('products', p.main_image);
              return (
                <div key={p.id} className="product-admin-card">
                  <div className="product-admin-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img ? <img src={img} alt={p.title} /> : <span>بدون عکس</span>}
                  </div>
                  <div className="product-admin-content">
                    <h3>{p.title}</h3>
                    <p className="product-admin-meta">{p.category_name ?? 'بدون دسته‌بندی'}</p>
                    {p.dimensions && <p className="product-admin-dimensions">ابعاد: {p.dimensions}</p>}
                    <div className="product-admin-footer">
                      <span className={`status-badge ${p.is_active ? 'active' : 'inactive'}`}>
                        {p.is_active ? 'فعال' : 'غیرفعال'}
                      </span>
                      {!!p.is_featured && <span className="featured-badge">⭐ محصول منتخب</span>}
                      <span className="sort-badge">ترتیب: {p.sort_order}</span>
                    </div>
                    <div className="product-admin-actions">
                      <Link href={`/admin/products/${p.id}`} className="action-btn edit-btn">
                        ویرایش
                      </Link>
                      <Link href={`/admin/products/${p.id}/images`} className="action-btn">
                        گالری تصاویر
                      </Link>
                      <ConfirmForm action={deleteProduct.bind(null, p.id)} message="این محصول حذف شود؟">
                        <button type="submit" className="action-btn delete-btn">
                          حذف
                        </button>
                      </ConfirmForm>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p>محصولی با این مشخصات پیدا نشد.</p>
        )}
      </div>
    </>
  );
}
