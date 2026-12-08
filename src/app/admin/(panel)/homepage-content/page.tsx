import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import Field, { Card } from '@/components/admin/Field';
import { db } from '@/lib/db';
import { saveHomepageContent } from '../../actions/content';

export const metadata = { title: 'متن معرفی محصولات' };

export default function HomepageContentPage() {
  const data = (db.prepare('SELECT * FROM homepage_content LIMIT 1').get() as
    | { title: string; content: string | null }
    | undefined) ?? { title: '', content: '' };

  return (
    <>
      <AdminHeader
        title="متن معرفی محصولات"
        subtitle="عنوان و متنی که بالای محصولات صفحه اصلی نمایش داده می‌شود."
        back={{ href: '/admin/homepage', label: 'صفحه اصلی' }}
      />
      <ActionForm action={saveHomepageContent}>
        <Card>
          <div className="a-grid">
            <Field label="عنوان" htmlFor="title" full>
              <input id="title" type="text" name="title" defaultValue={data.title} required />
            </Field>
            <Field label="متن" htmlFor="content" full>
              <textarea id="content" name="content" defaultValue={data.content ?? ''} rows={6} required />
            </Field>
          </div>
        </Card>
        <button type="submit" className="a-btn primary">
          ذخیره تغییرات
        </button>
      </ActionForm>
    </>
  );
}
