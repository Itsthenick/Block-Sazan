'use client';

import { useState } from 'react';

export default function ProductGallery({
  title,
  mainImage,
  gallery,
}: {
  title: string;
  mainImage: string | null;
  gallery: string[];
}) {
  const [current, setCurrent] = useState<string | null>(mainImage);
  const thumbs = [...(mainImage ? [mainImage] : []), ...gallery];

  return (
    <div className="product-gallery">
      <div className="product-main-image">
        {current ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img id="mainProductImage" src={current} alt={title} />
        ) : (
          <div className="product-image-placeholder">تصویری برای این محصول ثبت نشده است</div>
        )}
      </div>

      {gallery.length > 0 && (
        <div className="gallery-grid">
          {thumbs.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              className={`gallery-item ${src === current ? 'active' : ''}`}
              onClick={() => setCurrent(src)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={i === 0 && mainImage ? title : `تصویر ${title}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
