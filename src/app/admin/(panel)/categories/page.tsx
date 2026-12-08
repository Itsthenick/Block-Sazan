import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import Field, { Card, Empty } from '@/components/admin/Field';
import { Icons } from '@/components/admin/icons';
import { db, type Category } from '@/lib/db';
import { toFa } from '@/lib/format';
import { addCategory, deleteCategory } from '../../actions/content';

export const metadata = { title: 'دسته‌بندی‌ها' };

export default function CategoriesPage() {
  const categories = db
    .prepare(
      `SELECT categories.*, (SELECT COUNT(*) FROM products WHERE products.category_id = categories.id) AS product_count
       FROM categories ORDER BY id DESC`,
    )
    .all() as (Category & { product_count: number })[];

  return (
    <>
      <AdminHeader title="دسته‌بندی‌ها" subtitle="محصولات را در گروه‌های مرتب دسته‌بندی کنید تا مشتری راحت‌تر پیدا کند." />

      <div className="a-two">
        <Card title="دسته‌بندی جدید">
          <ActionForm action={addCategory} resetOnSuccess>
            <Field label="نام دسته‌بندی" htmlFor="name">
              <input id="name" type="text" name="name" placeholder="مثلاً بلوک سیمانی" required />
            </Field>
            <div className="a-form-actions">
              <button type="submit" className="a-btn primary btn">
                <Icons.plus /> افزودن
              </button>
            </div>
          </ActionForm>
        </Card>

        <section className="a-card flush">
          <div className="a-count">{toFa(categories.length)} دسته‌بندی</div>
          {categories.length > 0 ? (
            <table className="a-table">
              <thead>
                <tr>
                  <th>نام</th>
                  <th>تعداد محصول</th>
                  <th className="end">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.name}</strong>
                    </td>
                    <td className="num">{toFa(c.product_count)}</td>
                    <td className="end">
                      <ConfirmForm
                        action={deleteCategory.bind(null, c.id)}
                        title="حذف دسته‌بندی"
                        message={
                          c.product_count
                            ? `«${c.name}» حذف می‌شود و ${toFa(c.product_count)} محصول آن بدون دسته‌بندی می‌مانند.`
                            : `«${c.name}» حذف می‌شود.`
                        }
                      >
                        <button type="submit" className="a-icon-btn danger delete-btn" aria-label={`حذف ${c.name}`}>
                          <Icons.trash />
                        </button>
                      </ConfirmForm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Empty title="هنوز دسته‌بندی‌ای نیست" text="از فرم کنار، اولین دسته را بسازید." />
          )}
        </section>
      </div>
    </>
  );
}
