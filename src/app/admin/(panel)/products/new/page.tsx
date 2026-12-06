import AdminHeader from '@/components/admin/AdminHeader';
import ProductForm from '@/components/admin/ProductForm';
import { db, type Category } from '@/lib/db';

export const metadata = { title: 'افزودن محصول' };

export default function NewProductPage() {
  const categories = db.prepare('SELECT * FROM categories ORDER BY name ASC').all() as Category[];
  return (
    <>
      <AdminHeader
        title="افزودن محصول"
        subtitle="اطلاعات محصول جدید را وارد کنید."
        links={[
          { href: '/admin/products', label: 'بازگشت به محصولات' },
          { href: '/admin', label: 'داشبورد' },
        ]}
      />
      <ProductForm categories={categories} />
    </>
  );
}
