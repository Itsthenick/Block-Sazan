import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { db, type Category } from '@/lib/db';
import { addCategory, deleteCategory } from '../../actions/content';

export const metadata = { title: 'مدیریت دسته‌بندی‌ها' };

export default function CategoriesPage() {
  const categories = db.prepare('SELECT * FROM categories ORDER BY id DESC').all() as Category[];
  return (
    <>
      <AdminHeader
        title="مدیریت دسته‌بندی‌ها"
        subtitle="دسته‌بندی محصولات بلوک را از این بخش مدیریت کنید."
        links={[{ href: '/admin', label: 'بازگشت به داشبورد' }]}
      />

      <div className="card form-card">
        <h3>افزودن دسته‌بندی جدید</h3>
        <ActionForm action={addCategory} resetOnSuccess>
          <div className="input-group">
            <input type="text" name="name" placeholder="مثلاً بلوک سیمانی" required />
          </div>
          <button type="submit" className="btn">
            افزودن دسته‌بندی
          </button>
        </ActionForm>
      </div>

      <div className="card table-card">
        <h3>لیست دسته‌بندی‌ها</h3>
        {categories.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>نام دسته‌بندی</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>
                    <ConfirmForm action={deleteCategory.bind(null, c.id)} message="این دسته‌بندی حذف شود؟">
                      <button type="submit" className="danger-link">
                        حذف
                      </button>
                    </ConfirmForm>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>هنوز دسته‌بندی‌ای ثبت نشده است.</p>
        )}
      </div>
    </>
  );
}
