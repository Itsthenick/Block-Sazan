import Link from 'next/link';
import type { Metadata } from 'next';
import { db, getSettings, type HomepageSection, type Product } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import Nl2br from '@/components/Nl2br';

export const metadata: Metadata = { title: 'تولید و فروش بلوک ساختمانی' };

export default function HomePage() {
  const settings = getSettings();

  const featured = db
    .prepare('SELECT * FROM products WHERE is_active = 1 AND is_featured = 1 ORDER BY sort_order ASC')
    .all() as Product[];

  const sections = db
    .prepare('SELECT * FROM homepage_sections WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')
    .all() as HomepageSection[];

  const heroImage = uploadUrl('hero', settings.hero_image);

  return (
    <>
      <section
        className="hero"
        style={
          heroImage
            ? {
                background: `linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.75)), url('${heroImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
      >
        <div className="hero-content">
          <h1>{settings.hero_title ?? 'تولید و فروش انواع بلوک ساختمانی'}</h1>
          <p>{settings.hero_subtitle ?? 'تولید مستقیم از کارخانه با کیفیت بالا و ارسال سریع'}</p>
          <div className="hero-buttons">
            <Link href="/products" className="btn">
              مشاهده محصولات
            </Link>
            <Link href="/contact" className="btn-outline">
              تماس با ما
            </Link>
          </div>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="homepage-sections">
          <div className="container">
            {sections.map((section, index) => {
              const img = uploadUrl('homepage', section.image);
              return (
                <div key={section.id} className={`homepage-block reveal ${index % 2 ? 'reverse' : ''}`}>
                  <div className="homepage-block-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img && <img src={img} alt={section.title} />}
                  </div>
                  <div className="homepage-block-content">
                    <h2>{section.title}</h2>
                    <p>
                      <Nl2br text={section.description} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="featured-products reveal">
        <div className="container">
          <h2>محصولات منتخب</h2>
          <div className="products-grid">
            {featured.length > 0 ? (
              featured.map((product) => {
                const img = uploadUrl('products', product.main_image);
                return (
                  <div key={product.id} className="product-card reveal">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img && <img src={img} alt={product.title} />}
                    <h3>{product.title}</h3>
                    <p>{product.short_description}</p>
                    <Link href={`/product/${product.id}`} className="product-btn">
                      مشاهده جزئیات
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="empty-products">در حال حاضر محصول منتخبی برای نمایش وجود ندارد.</div>
            )}
          </div>
        </div>
      </section>

      {(settings.workshop_text || settings.location_image || settings.workshop_address) && (
        <section className="workshop-section reveal">
          <div className="container">
            <h2>کارگاه تولید</h2>
            {settings.workshop_text && (
              <p>
                <Nl2br text={settings.workshop_text} />
              </p>
            )}
            {settings.location_image && (
              <div className="workshop-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={uploadUrl('location', settings.location_image)!} alt="کارگاه تولید" />
              </div>
            )}
            {settings.workshop_address && (
              <div className="workshop-address">
                📍 <Nl2br text={settings.workshop_address} />
              </div>
            )}
          </div>
        </section>
      )}

      <section className="features-section reveal">
        <div className="container">
          <div className="feature-card reveal">🏭 تولید مستقیم</div>
          <div className="feature-card reveal">🚚 ارسال سریع</div>
          <div className="feature-card reveal">⭐ کیفیت بالا</div>
          <div className="feature-card reveal">💰 قیمت رقابتی</div>
        </div>
      </section>
    </>
  );
}
