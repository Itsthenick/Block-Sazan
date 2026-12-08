import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import Field, { Card } from '@/components/admin/Field';
import ImageField from '@/components/admin/ImageField';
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

  return (
    <>
      <AdminHeader title="تنظیمات سایت" subtitle="لوگو، تصویر اصلی، اطلاعات کارگاه و راه‌های تماس." />

      <ActionForm action={saveSiteSettings} multipart>
        <Card title="لوگو و صفحه اول" text="اولین چیزی که بازدیدکننده می‌بیند.">
          <div className="a-grid">
            <ImageField name="logo" label="لوگوی سایت" current={uploadUrl('logo', s.logo)} hint="ترجیحاً PNG با پس‌زمینه شفاف." />
            <ImageField name="hero_image" label="تصویر اصلی صفحه اول" current={uploadUrl('hero', s.hero_image)} wide />
            <Field label="عنوان صفحه اول" htmlFor="hero_title" full>
              <input id="hero_title" type="text" name="hero_title" defaultValue={v('hero_title')} />
            </Field>
            <Field label="زیرعنوان" htmlFor="hero_subtitle" full>
              <textarea id="hero_subtitle" name="hero_subtitle" rows={3} defaultValue={v('hero_subtitle')} />
            </Field>
          </div>
        </Card>

        <Card title="کارگاه">
          <div className="a-grid">
            <Field label="آدرس کارگاه" htmlFor="workshop_address" full>
              <textarea id="workshop_address" name="workshop_address" rows={3} defaultValue={v('workshop_address')} />
            </Field>
            <Field label="متن معرفی کارگاه" htmlFor="workshop_text" full>
              <textarea id="workshop_text" name="workshop_text" rows={4} defaultValue={v('workshop_text')} />
            </Field>
            <ImageField name="location_image" label="تصویر کارگاه" current={uploadUrl('location', s.location_image)} wide />
          </div>
        </Card>

        <Card title="اطلاعات تماس">
          <div className="a-grid">
            <Field label="شماره تماس" htmlFor="phone">
              <input id="phone" type="text" name="phone" defaultValue={v('phone')} dir="ltr" />
            </Field>
            <Field label="ایمیل" htmlFor="email">
              <input id="email" type="email" name="email" defaultValue={v('email')} />
            </Field>
            <Field label="توضیح کوتاه پایین سایت" htmlFor="description" hint="در فوتر و صفحه تماس نمایش داده می‌شود." full>
              <textarea id="description" name="description" rows={3} defaultValue={v('description')} />
            </Field>
          </div>
        </Card>

        <Card title="شبکه‌های اجتماعی" text="آدرس کامل صفحه را وارد کنید. خالی بگذارید تا نمایش داده نشود.">
          <div className="a-grid">
            {SOCIALS.map(([key, label]) => (
              <Field key={key} label={label} htmlFor={key}>
                <input id={key} type="text" name={key} defaultValue={v(key)} placeholder="https://…" dir="ltr" />
              </Field>
            ))}
          </div>
        </Card>

        <button type="submit" className="a-btn primary">
          ذخیره تنظیمات
        </button>
      </ActionForm>
    </>
  );
}
