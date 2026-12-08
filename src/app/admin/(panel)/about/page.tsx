import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import Field, { Card } from '@/components/admin/Field';
import ImageField from '@/components/admin/ImageField';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { saveAboutSettings } from '../../actions/settings';

export const metadata = { title: 'درباره ما' };

const ORDINALS = ['اول', 'دوم', 'سوم', 'چهارم'];

export default function AboutSettingsPage() {
  const s = getSettings();
  const v = (k: string) => (s[k] as string | null) ?? '';

  const text = (name: string, label: string, opts: { area?: boolean; full?: boolean } = {}) => (
    <Field label={label} htmlFor={name} full={opts.full}>
      {opts.area ? (
        <textarea id={name} name={name} defaultValue={v(name)} rows={5} />
      ) : (
        <input id={name} type="text" name={name} defaultValue={v(name)} />
      )}
    </Field>
  );

  return (
    <>
      <AdminHeader title="درباره ما" subtitle="محتوای صفحه «درباره ما» را از اینجا ویرایش کنید." />

      <ActionForm action={saveAboutSettings} multipart>
        <Card title="بالای صفحه">
          <div className="a-grid">
            {text('about_hero_title', 'عنوان اصلی')}
            {text('about_hero_subtitle', 'زیرعنوان')}
          </div>
        </Card>

        <Card title="معرفی مجموعه">
          <div className="a-grid">
            {text('about_title', 'عنوان بخش معرفی', { full: true })}
            {text('about_text', 'متن معرفی', { area: true, full: true })}
            <ImageField name="about_image" label="تصویر" current={uploadUrl('about', s.about_image)} removeName="remove_about_image" wide />
          </div>
        </Card>

        <Card title="مزیت‌های مجموعه" text="چهار مزیت که زیر معرفی نمایش داده می‌شوند.">
          <div className="a-grid">
            {ORDINALS.map((o, i) => (
              <div key={i} style={{ display: 'contents' }}>
                {text(`about_feature_${i + 1}_title`, `عنوان مزیت ${o}`)}
                {text(`about_feature_${i + 1}_text`, `توضیح مزیت ${o}`)}
              </div>
            ))}
          </div>
        </Card>

        <Card title="پایین صفحه">
          <div className="a-grid">
            {text('about_cta_title', 'عنوان دعوت به تماس')}
            {text('about_cta_text', 'متن دعوت به تماس')}
          </div>
        </Card>

        <button type="submit" className="a-btn primary">
          ذخیره تغییرات
        </button>
      </ActionForm>
    </>
  );
}
