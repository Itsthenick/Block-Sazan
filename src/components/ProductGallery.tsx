'use client';

import { useState } from 'react';

export default function ProductGallery({ title, images }: { title: string; images: string[] }) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="gallery">
        <div className="gallery-main muted">تصویری برای این محصول ثبت نشده است</div>
      </div>
    );
  }

  return (
    <div className="gallery">
      <div className="gallery-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[current]} alt={title} />
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              className="thumb"
              aria-pressed={i === current}
              aria-label={`نمایش تصویر ${i + 1} از ${images.length}`}
              onClick={() => setCurrent(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
