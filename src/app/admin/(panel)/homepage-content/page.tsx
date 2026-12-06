import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import { db } from '@/lib/db';
import { saveHomepageContent } from '../../actions/content';

export const metadata = { title: 'معرفی محصولات' };

export default function HomepageContentPage() {
  const data = (db.prepare('SELECT * FROM homepage_content LIMIT 1').get() as
    | { title: string; content: string | null }
    | undefined) ?? { title: '', content: '' };

  return (
    <>
      <AdminHeader
        title="معرفی محصولات"
        subtitle="متن نمایش داده شده در صفحه اصلی"
        links={[{ href: '/admin/homepage', label: 'بازگشت' }]}
      />
      <div className="card">
        <ActionForm action={saveHomepageContent}>
          <div className="input-group">
            <input type="text" name="title" defaultValue={data.title} required />
          </div>
          <div className="input-group">
            <textarea name="content" defaultValue={data.content ?? ''} required />
          </div>
          <button type="submit" className="btn">
            ذخیره تغییرات
          </button>
        </ActionForm>
      </div>
    </>
  );
}
