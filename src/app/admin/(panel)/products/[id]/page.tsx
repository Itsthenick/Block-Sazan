import { notFound } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import ProductForm from '@/components/admin/ProductForm';
import { db, type Category, type Product } from '@/lib/db';

export const metadata = { title: 'ویرایش محصول' };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(id)) as Product | undefined;
  if (!product) notFound();
  const categories = db.prepare('SELECT * FROM categories ORDER BY name ASC').all() as Category[];

  return (
    <>
      <AdminHeader
        title={product.title}
        subtitle="ویرایش اطلاعات محصول"
        back={{ href: '/admin/products', label: 'محصولات' }}
        links={[{ href: `/admin/products/${product.id}/images`, label: 'گالری تصاویر', icon: 'images' }]}
      />
      <ProductForm product={product} categories={categories} />
    </>
  );
}
