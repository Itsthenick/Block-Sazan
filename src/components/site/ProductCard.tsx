import Link from 'next/link';
import { uploadUrl } from '@/lib/uploads';
import type { Product } from '@/lib/db';
import { ArrowIcon } from './Icons';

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
        {p.category_name && <span className="pcard-pill">{p.category_name}</span>}
      </div>
      <div className="pcard-body">
        <div>
          <h3>{p.title}</h3>
          {p.dimensions && <p className="pcard-spec">ابعاد: {p.dimensions}</p>}
        </div>
        <span className="pcard-go">
          <ArrowIcon size={16} />
        </span>
      </div>
    </Link>
  );
}
