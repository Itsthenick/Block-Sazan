import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db, getSettings, type Product, type ProductImage } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { safeHref, telHref } from '@/lib/format';
import Nl2br from '@/components/Nl2br';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/site/ProductCard';
import { PhoneIcon } from '@/components/site/Icons';

function load(idParam: string) {
  if (!/^\d+$/.test(idParam)) return null;
  return (
    (db
      .prepare(
        `SELECT products.*, categories.name AS category_name
         FROM products LEFT JOIN categories ON categories.id = products.category_id
         WHERE products.id = ? AND products.is_active = 1 LIMIT 1`
      )
      .get(Number(idParam)) as Product | undefined) ?? null
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = load((await params).id);
  return {
    title: p ? `${p.title} | بلوک سازان` : 'محصول پیدا نشد',
    description: p?.short_description || undefined,
  };
}

const MESSENGERS = [
  ['whatsapp', 'واتساپ'],
  ['telegram', 'تلگرام'],
  ['bale', 'بله'],
  ['rubika', 'روبیکا'],
] as const;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = load((await params).id);
  if (!p) notFound();

  const s = getSettings();
  const tel = telHref(s.phone);

  const gallery = db
    .prepare('SELECT * FROM product_images WHERE product_id = ? ORDER BY id ASC')
    .all(p.id) as ProductImage[];
  const images = [uploadUrl('products', p.main_image), ...gallery.map((g) => uploadUrl('products', g.image_name))].filter(
    (x): x is string => !!x
  );

  const related = p.category_id
    ? (db
        .prepare(
          `SELECT products.*, categories.name AS category_name FROM products
           LEFT JOIN categories ON categories.id = products.category_id
           WHERE products.is_active = 1 AND products.category_id = ? AND products.id != ?
           ORDER BY products.sort_order ASC, products.id DESC LIMIT 4`
        )
        .all(p.category_id, p.id) as Product[])
    : [];

  const links = MESSENGERS.map(([k, label]) => ({ label, href: safeHref(s[k]) })).filter((l) => l.href);

  return (
    <>
      <div className="wrap">
        <ol className="crumbs" aria-label="مسیر">
          <li><Link href="/products">محصولات</Link></li>
          {p.category_name && (
            <li><Link href={`/products?category=${p.category_id}`}>{p.category_name}</Link></li>
          )}
          <li aria-current="page">{p.title}</li>
        </ol>

        <div className="detail">
          <ProductGallery title={p.title} images={images} />

          <div className="detail-info">
            {p.category_name && <span className="detail-cat">{p.category_name}</span>}
            <h1>{p.title}</h1>
            {p.short_description && (
              <p className="intro">
                <Nl2br text={p.short_description} />
              </p>
            )}

            <dl className="specs">
              {p.dimensions && (
                <div>
                  <dt>ابعاد</dt>
                  <dd>{p.dimensions}</dd>
                </div>
              )}
              {p.category_name && (
                <div>
                  <dt>دسته‌بندی</dt>
                  <dd>{p.category_name}</dd>
                </div>
              )}
              <div>
                <dt>قیمت</dt>
                <dd>طبق نرخ روز، با تماس</dd>
              </div>
            </dl>

            {(tel || links.length > 0) && (
              <div className="quote">
                <h2>قیمت این محصول را بپرسید</h2>
                <p>نام محصول و تعداد مورد نیاز را بگویید تا قیمت روز و زمان تحویل اعلام شود.</p>
                <div className="quote-actions">
                  {tel && (
                    <a href={tel} className="btn btn--primary">
                      <PhoneIcon />
                      <span dir="ltr">{s.phone}</span>
                    </a>
                  )}
                  {links.map((l) => (
                    <a key={l.label} href={l.href!} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {p.description && (
          <section className="desc">
            <h2>توضیحات</h2>
            <div className="prose">
              <p>
                <Nl2br text={p.description} />
              </p>
            </div>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="section section--slab">
          <div className="wrap">
            <div className="section-head">
              <h2>محصولات مشابه</h2>
            </div>
            <div className="pgrid">
              {related.map((r) => (
                <ProductCard key={r.id} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {tel && (
        <div className="sticky-call">
          <a href={tel} className="btn btn--primary">
            <PhoneIcon />
            تماس برای قیمت
          </a>
        </div>
      )}
    </>
  );
}
