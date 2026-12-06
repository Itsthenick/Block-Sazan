import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import '@/styles/product.css';
import { db, getSettings, type Product, type ProductImage } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import Nl2br from '@/components/Nl2br';
import ProductGallery from '@/components/ProductGallery';

function load(idParam: string) {
  if (!/^\d+$/.test(idParam)) return null;
  const product = db
    .prepare(
      `SELECT products.*, categories.name AS category_name
       FROM products LEFT JOIN categories ON categories.id = products.category_id
       WHERE products.id = ? AND products.is_active = 1 LIMIT 1`
    )
    .get(Number(idParam)) as Product | undefined;
  return product ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const product = load((await params).id);
  return { title: product ? `${product.title} | بلوک سازان` : 'محصول یافت نشد' };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const product = load((await params).id);
  if (!product) notFound();

  const settings = getSettings();

  const galleryImages = db
    .prepare('SELECT * FROM product_images WHERE product_id = ? ORDER BY id ASC')
    .all(product.id) as ProductImage[];

  const related = db
    .prepare(
      `SELECT * FROM products
       WHERE is_active = 1 AND category_id = ? AND id != ?
       ORDER BY sort_order ASC, id DESC LIMIT 3`
    )
    .all(product.category_id, product.id) as Product[];

  const phone = settings.phone;
  const whatsapp = settings.whatsapp && /^https?:\/\//i.test(settings.whatsapp) ? settings.whatsapp : null;

  return (
    <main className="product-page">
      <section className="product-top-gradient">
        <div className="container">
          <div className="product-top-content">
            <span>جزئیات محصول</span>
            <h1>{product.title}</h1>
            <p>مشاهده مشخصات کامل محصول و ثبت سفارش مستقیم</p>
          </div>
        </div>
      </section>

      <section className="product-hero">
        <div className="container">
          <div className="product-layout">
            <ProductGallery
              title={product.title}
              mainImage={uploadUrl('products', product.main_image)}
              gallery={galleryImages.map((g) => uploadUrl('products', g.image_name)!)}
            />

            <div className="product-info">
              {product.category_name && <span className="product-badge">{product.category_name}</span>}
              <h2>{product.title}</h2>

              {product.dimensions && (
                <div className="product-meta">
                  <span>ابعاد محصول</span>
                  <strong>{product.dimensions}</strong>
                </div>
              )}

              {product.short_description && (
                <div className="product-short-description">
                  <Nl2br text={product.short_description} />
                </div>
              )}

              <div className="contact-box">
                <div>
                  <span className="contact-label">قیمت محصول</span>
                  <h3>برای دریافت قیمت تماس بگیرید</h3>
                  <p>برای استعلام قیمت روز و ثبت سفارش مستقیم با ما در ارتباط باشید.</p>
                </div>
                <div className="product-actions">
                  {phone && (
                    <a href={`tel:${phone}`} className="btn-primary">
                      تماس تلفنی
                    </a>
                  )}
                  {whatsapp && (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                      واتساپ
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-description-section">
        <div className="container">
          <div className="section-title">
            <span>معرفی محصول</span>
            <h2>توضیحات محصول</h2>
          </div>
          <div className="product-description">
            {product.description ? <Nl2br text={product.description} /> : 'توضیحاتی برای این محصول ثبت نشده است.'}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-products">
          <div className="container">
            <div className="section-title">
              <span>پیشنهادهای بیشتر</span>
              <h2>محصولات مشابه</h2>
            </div>
            <div className="related-products-grid">
              {related.map((r) => {
                const img = uploadUrl('products', r.main_image);
                return (
                  <article key={r.id} className="related-product-card">
                    <Link href={`/product/${r.id}`} className="related-product-image">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {img ? <img src={img} alt={r.title} /> : <span>بدون تصویر</span>}
                    </Link>
                    <div className="related-product-content">
                      <h3>{r.title}</h3>
                      {r.dimensions && <p>ابعاد: {r.dimensions}</p>}
                      <Link href={`/product/${r.id}`} className="product-btn">
                        مشاهده جزئیات
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
