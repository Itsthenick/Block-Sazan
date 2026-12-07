import Link from 'next/link';
import type { Metadata } from 'next';
import { db, getSettings, type HomepageSection, type Product } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { telHref, toFa } from '@/lib/format';
import Nl2br from '@/components/Nl2br';
import BlockSection from '@/components/site/BlockSection';
import ProductCard from '@/components/site/ProductCard';
import { PhoneIcon, ArrowIcon, FactoryIcon, TruckIcon, ShieldIcon, TagIcon } from '@/components/site/Icons';

export const metadata: Metadata = { title: 'بلوک سازان | تولید و فروش بلوک ساختمانی' };

export default function HomePage() {
  const s = getSettings();

  const featured = db
    .prepare(
      `SELECT products.*, categories.name AS category_name FROM products
       LEFT JOIN categories ON categories.id = products.category_id
       WHERE products.is_active = 1 AND products.is_featured = 1
       ORDER BY products.sort_order ASC, products.id DESC LIMIT 8`
    )
    .all() as Product[];

  const categories = db
    .prepare(
      `SELECT c.id, c.name, COUNT(p.id) AS n FROM categories c
       LEFT JOIN products p ON p.category_id = c.id AND p.is_active = 1
       GROUP BY c.id HAVING n > 0 ORDER BY c.name`
    )
    .all() as { id: number; name: string; n: number }[];

  const sections = db
    .prepare('SELECT * FROM homepage_sections WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')
    .all() as HomepageSection[];

  const heroImage = uploadUrl('hero', s.hero_image);
  const tel = telHref(s.phone);
  const locationImage = uploadUrl('location', s.location_image);

  return (
    <>
      <section className="hero on-dark">
        <div className="wrap">
          <div className="hero-in">
            <h1>{s.hero_title || 'تولید و فروش انواع بلوک ساختمانی'}</h1>
            <p className="lead">{s.hero_subtitle || 'تولید مستقیم از کارخانه با کیفیت بالا و ارسال سریع'}</p>
            <div className="hero-actions">
              <Link href="/products" className="btn btn--primary">
                مشاهده محصولات
              </Link>
              {tel ? (
                <a href={tel} className="btn btn--ghost">
                  <PhoneIcon />
                  <span dir="ltr">{s.phone}</span>
                </a>
              ) : (
                <Link href="/contact" className="btn btn--ghost">
                  تماس با ما
                </Link>
              )}
            </div>
          </div>

          <div className="hero-visual">
            {heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="hero-photo" src={heroImage} alt="" />
            ) : (
              <div className="hero-glass">
                <BlockSection />
              </div>
            )}
            <span className="hero-badge hero-badge--a">تولید مستقیم</span>
            <span className="hero-badge hero-badge--b">ارسال به سراسر کشور</span>
          </div>
        </div>
        <span className="teeth" aria-hidden="true" />
      </section>

      {categories.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>دسته‌بندی محصولات</h2>
            </div>
            <nav className="cat-grid" aria-label="دسته‌بندی محصولات">
              {categories.map((c) => (
                <Link key={c.id} href={`/products?category=${c.id}`} className="cat-tile">
                  <span className="cat-name">{c.name}</span>
                  <span className="cat-meta">
                    <span className="cat-count">{toFa(c.n)} محصول</span>
                    <span className="cat-go">
                      <ArrowIcon />
                    </span>
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
      )}

      <section className="section" style={categories.length ? { paddingTop: 0 } : undefined}>
        <div className="wrap">
          <div className="section-head">
            <h2>محصولات منتخب</h2>
            <Link href="/products" className="text-link">
              همه محصولات
            </Link>
          </div>
          {featured.length > 0 ? (
            <div className="pgrid">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="muted">هنوز محصول منتخبی انتخاب نشده است. از بخش «همه محصولات» فهرست کامل را ببینید.</p>
          )}
        </div>
      </section>

      {sections.length > 0 && (
        <section className="section section--slab">
          <div className="wrap">
            {sections.map((sec) => {
              const img = uploadUrl('homepage', sec.image);
              return (
                <div key={sec.id} className="story">
                  <div className="story-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img && <img src={img} alt="" loading="lazy" decoding="async" />}
                  </div>
                  <div className="prose">
                    <h2>{sec.title}</h2>
                    <p>
                      <Nl2br text={sec.description} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <ul className="claims">
            <li><span className="claim-icon"><FactoryIcon /></span>تولید مستقیم</li>
            <li><span className="claim-icon"><TruckIcon /></span>ارسال سریع</li>
            <li><span className="claim-icon"><ShieldIcon /></span>کیفیت بالا</li>
            <li><span className="claim-icon"><TagIcon /></span>قیمت رقابتی</li>
          </ul>
        </div>
      </section>

      {(s.workshop_text || locationImage || s.workshop_address) && (
        <section className="section section--slab">
          <div className="wrap workshop">
            <div className="prose">
              <h2>کارگاه تولید</h2>
              {s.workshop_text && (
                <p style={{ marginTop: 14 }}>
                  <Nl2br text={s.workshop_text} />
                </p>
              )}
              {s.workshop_address && (
                <p className="address">
                  <Nl2br text={s.workshop_address} />
                </p>
              )}
            </div>
            {locationImage && (
              <div className="workshop-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={locationImage} alt="کارگاه تولید" loading="lazy" decoding="async" />
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
