'use client';

import { useEffect, useId, useState } from 'react';

/** File input with live preview. `current` is the saved image URL. Optional "remove" checkbox. */
export default function ImageField({
  name,
  label,
  current,
  hint,
  removeName,
  wide,
}: {
  name: string;
  label: string;
  current?: string | null;
  hint?: string;
  removeName?: string;
  wide?: boolean;
}) {
  const id = useId();
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const shown = preview ?? current ?? null;

  return (
    <div className="a-field full">
      <label htmlFor={id}>{label}</label>
      <div className={`a-image ${wide ? 'wide' : ''}`}>
        <div className="a-image-box">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shown} alt="" />
          ) : (
            <span>بدون تصویر</span>
          )}
        </div>
        <div className="a-image-side">
          <label htmlFor={id} className="a-btn ghost small">
            {current || preview ? 'انتخاب تصویر دیگر' : 'انتخاب تصویر'}
          </label>
          <input
            id={id}
            type="file"
            name={name}
            accept="image/png, image/jpeg, image/webp"
            className="a-file"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setFileName(f?.name ?? '');
              setPreview(f ? URL.createObjectURL(f) : null);
            }}
          />
          <small>{fileName || hint || 'JPG، PNG یا WebP، حداکثر ۱۵ مگابایت؛ حجم خودکار کم می‌شود'}</small>
          {removeName && current && !preview && (
            <label className="a-inline-check">
              <input type="checkbox" name={removeName} /> حذف تصویر فعلی
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
