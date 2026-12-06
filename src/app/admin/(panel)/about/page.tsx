import Link from 'next/link';
import '@/styles/admin-about-settings.css';
import ActionForm from '@/components/admin/ActionForm';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { saveAboutSettings } from '../../actions/settings';

export const metadata = { title: 'مدیریت درباره ما' };

const ORDINALS = ['اول', 'دوم', 'سوم', 'چهارم'];

export default function AboutSettingsPage() {
  const s = getSettings();
  const v = (k: string) => (s[k] as string | null) ?? '';
  const aboutImage = uploadUrl('about', s.about_image);

  const Field = ({ name, label, textarea, full }: { name: string; label: string; textarea?: boolean; full?: boolean }) => (
    <div className={`form-group ${full ? 'full-width' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {textarea ? (
        <textarea id={name} name={name} defaultValue={v(name)} />
      ) : (
        <input type="text" id={name} name={name} defaultValue={v(name)} />
      )}
    </div>
  );

  return (
    <div className="page-about-settings">
      <div className="container">
        <div className="page-header">
          <div>
            <h2>مدیریت درباره ما</h2>
            <p>محتوای صفحه درباره ما را ویرایش کنید</p>
          </div>
          <Link href="/admin" className="back-btn">
            بازگشت به داشبورد
          </Link>
        </div>

        <ActionForm action={saveAboutSettings} multipart className="settings-form">
          <div className="settings-box">
            <h3>هدر صفحه</h3>
            <div className="form-grid">
              <Field name="about_hero_title" label="عنوان اصلی" />
              <Field name="about_hero_subtitle" label="زیرعنوان" />
            </div>
          </div>

          <div className="settings-box">
            <h3>معرفی مجموعه</h3>
            <div className="form-grid">
              <Field name="about_title" label="عنوان بخش معرفی" full />
              <Field name="about_text" label="متن معرفی" textarea full />
              <div className="form-group full-width">
                <label htmlFor="about_image">تصویر درباره ما</label>
                {aboutImage && (
                  <div className="image-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={aboutImage} alt="تصویر درباره ما" />
                    <label className="remove-image">
                      <input type="checkbox" name="remove_about_image" /> حذف تصویر فعلی
                    </label>
                  </div>
                )}
                <input type="file" id="about_image" name="about_image" accept=".jpg,.jpeg,.png,.webp" />
              </div>
            </div>
          </div>

          <div className="settings-box">
            <h3>مزیت‌های مجموعه</h3>
            <div className="form-grid">
              {ORDINALS.map((o, i) => (
                <div key={i} style={{ display: 'contents' }}>
                  <Field name={`about_feature_${i + 1}_title`} label={`عنوان مزیت ${o}`} />
                  <Field name={`about_feature_${i + 1}_text`} label={`توضیح مزیت ${o}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="settings-box">
            <h3>بخش پایانی</h3>
            <div className="form-grid">
              <Field name="about_cta_title" label="عنوان دعوت به تماس" />
              <Field name="about_cta_text" label="متن دعوت به تماس" />
            </div>
          </div>

          <button type="submit" className="save-btn">
            ذخیره تغییرات
          </button>
        </ActionForm>
      </div>
    </div>
  );
}
