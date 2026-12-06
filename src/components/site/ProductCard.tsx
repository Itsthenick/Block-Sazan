import Link from 'next/link';
import { uploadUrl } from '@/lib/uploads';
import type { Product } from '@/lib/db';

export default function ProductCard({ product: p }: { product: Product }) {
  const img = uploadUrl('products', p.main_image);
  return (
    <Link href={`/product/${p.id}`} className="pcard">
      <div className="pcard-img">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="pcard-empty">بدون تصویر</div>
        )}
      </div>
      <div className="pcard-body">
        {p.category_name && <span className="pcard-cat">{p.category_name}</span>}
        <h3>{p.title}</h3>
        {p.dimensions && <p className="pcard-spec">ابعاد: {p.dimensions}</p>}
      </div>
    </Link>
  );
}
