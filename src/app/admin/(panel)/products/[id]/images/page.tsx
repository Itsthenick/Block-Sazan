import { notFound } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { db, type Product, type ProductImage } from '@/lib/db';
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
      <AdminHeader title="گالری تصاویر" subtitle={product.title} links={[{ href: '/admin/products', label: 'بازگشت' }]} />

      <div className="card form-card">
        <ActionForm action={addGalleryImage.bind(null, productId)} multipart resetOnSuccess>
          <div className="input-group">
            <input type="file" name="image" accept="image/png, image/jpeg, image/webp" required />
          </div>
          <button type="submit" className="btn">
            آپلود تصویر
          </button>
        </ActionForm>
      </div>

      <div className="card table-card">
        <h3>تصاویر محصول</h3>
        {images.length > 0 ? (
          <div className="product-grid">
            {images.map((img) => (
              <div key={img.id} className="product-admin-card">
                <div className="product-admin-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={uploadUrl('products', img.image_name)!} alt="" />
                </div>
                <div className="product-admin-content">
                  <div className="product-admin-actions">
                    <ConfirmForm action={deleteGalleryImage.bind(null, productId, img.id)} message="این تصویر حذف شود؟">
                      <button type="submit" className="action-btn delete-btn">
                        حذف تصویر
                      </button>
                    </ConfirmForm>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>هنوز تصویری برای این محصول ثبت نشده است.</p>
        )}
      </div>
    </>
  );
}
