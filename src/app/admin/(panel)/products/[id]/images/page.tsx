import { notFound } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { Card, Empty } from '@/components/admin/Field';
import ImageField from '@/components/admin/ImageField';
import { Icons } from '@/components/admin/icons';
import { db, type Product, type ProductImage } from '@/lib/db';
import { toFa } from '@/lib/format';
import { uploadUrl } from '@/lib/uploads';
import { addGalleryImage, deleteGalleryImage } from '../../../../actions/products';

export const metadata = { title: 'گالری تصاویر' };

export default async function ProductImagesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const productId = Number(id);

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(productId) as Product | undefined;
  if (!product) notFound();
  const images = db
    .prepare('SELECT * FROM product_images WHERE product_id = ? ORDER BY id DESC')
    .all(productId) as ProductImage[];

  return (
    <>
      <AdminHeader
        title="گالری تصاویر"
        subtitle={product.title}
        back={{ href: '/admin/products', label: 'محصولات' }}
        links={[{ href: `/admin/products/${productId}`, label: 'ویرایش محصول', icon: 'edit' }]}
      />

      <Card title="افزودن تصویر" text="تصاویر اضافه در صفحه محصول به‌صورت گالری نمایش داده می‌شوند.">
        <ActionForm action={addGalleryImage.bind(null, productId)} multipart resetOnSuccess>
          <div className="a-grid">
            <ImageField name="image" label="تصویر جدید" wide />
          </div>
          <div className="a-form-actions">
            <button type="submit" className="a-btn primary">
              <Icons.upload /> آپلود تصویر
            </button>
          </div>
        </ActionForm>
      </Card>

      <section className="a-card flush">
        <div className="a-count">{images.length ? `${toFa(images.length)} تصویر در گالری` : 'گالری'}</div>
        {images.length > 0 ? (
          <div className="a-tiles">
            {images.map((img) => (
              <div key={img.id} className="a-tile">
                <div className="a-tile-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={uploadUrl('products', img.image_name)!} alt="" />
                </div>
                <div className="a-tile-body">
                  <ConfirmForm action={deleteGalleryImage.bind(null, productId, img.id)} title="حذف تصویر" message="این تصویر از گالری حذف می‌شود.">
                    <button type="submit" className="a-icon-btn danger delete-btn">
                      <Icons.trash /> حذف تصویر
                    </button>
                  </ConfirmForm>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty title="گالری خالی است" text="اولین تصویر را از فرم بالا اضافه کنید." />
        )}
      </section>
    </>
  );
}
