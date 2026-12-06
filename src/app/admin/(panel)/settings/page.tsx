import Link from 'next/link';
import '@/styles/admin-site-settings.css';
import ActionForm from '@/components/admin/ActionForm';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { saveSiteSettings } from '../../actions/settings';

export const metadata = { title: 'تنظیمات سایت' };

const SOCIALS: [string, string][] = [
  ['instagram', 'اینستاگرام'],
  ['telegram', 'تلگرام'],
  ['whatsapp', 'واتساپ'],
  ['bale', 'بله'],
  ['rubika', 'روبیکا'],
];

export default function SettingsPage() {
  const s = getSettings();
  const v = (k: string) => (s[k] as string | null) ?? '';
  const img = (dir: 'location' | 'logo' | 'hero', k: string, alt: string, cls: string) => {
    const url = uploadUrl(dir, s[k] as string | null);
    return url ? (
      <div className={cls}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={alt} />
      </div>
    ) : null;
  };

  return (
    <div className="page-site-settings">
      <div className="container">
        <div className="top-actions">
          <h2>تنظیمات سایت</h2>
          <Link href="/admin" className="back-btn">
            بازگشت به داشبورد
          </Link>
        </div>

        <ActionForm action={saveSiteSettings} multipart>
          <h3 className="section-title">اطلاعات کارگاه</h3>
          <label>آدرس کارگاه</label>
          <textarea name="workshop_address" rows={4} defaultValue={v('workshop_address')} />
          <label>متن معرفی کارگاه</label>
          <textarea name="workshop_text" rows={5} defaultValue={v('workshop_text')} />
          <label>تصویر کارگاه</label>
          <input type="file" name="location_image" accept=".jpg,.jpeg,.png,.webp" />
          {img('location', 'location_image', 'تصویر کارگاه', 'hero-preview')}

          <h3 className="section-title">لوگوی سایت</h3>
          <label>آپلود لوگو</label>
          <input type="file" name="logo" accept=".jpg,.jpeg,.png,.webp" />
          {img('logo', 'logo', 'لوگوی سایت', 'logo-preview')}

          <h3 className="section-title">تنظیمات Hero</h3>
          <label>عنوان Hero</label>
          <input type="text" name="hero_title" defaultValue={v('hero_title')} />
          <label>زیرعنوان Hero</label>
          <textarea name="hero_subtitle" rows={5} defaultValue={v('hero_subtitle')} />
          <label>تصویر Hero</label>
          <input type="file" name="hero_image" accept=".jpg,.jpeg,.png,.webp" />
          {img('hero', 'hero_image', 'تصویر Hero', 'hero-preview')}

          <h3 className="section-title">اطلاعات تماس</h3>
          <label>شماره تماس</label>
          <input type="text" name="phone" defaultValue={v('phone')} />
          <label>ایمیل</label>
          <input type="email" name="email" defaultValue={v('email')} />
          <label>توضیح کوتاه فوتر (صفحه تماس)</label>
          <textarea name="description" rows={3} defaultValue={v('description')} />

          <h3 className="section-title">شبکه‌های اجتماعی</h3>
          {SOCIALS.map(([key, label]) => (
            <div key={key} style={{ display: 'contents' }}>
              <label>{label}</label>
              <input type="text" name={key} defaultValue={v(key)} placeholder="https://..." />
            </div>
          ))}

          <button type="submit" className="btn">
            ذخیره تنظیمات
          </button>
        </ActionForm>
      </div>
    </div>
  );
}
