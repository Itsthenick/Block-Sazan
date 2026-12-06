import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { db, type HomepageSection } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import { deleteSection } from '../../actions/content';

export const metadata = { title: 'مدیریت صفحه اصلی' };

export default function HomepageSectionsPage() {
  const sections = db
    .prepare('SELECT * FROM homepage_sections ORDER BY sort_order ASC, id DESC')
    .all() as HomepageSection[];

  return (
    <>
      <AdminHeader
        title="مدیریت صفحه اصلی"
        subtitle="بخش‌های معرفی صفحه اصلی را مدیریت کنید."
        links={[
          { href: '/admin/homepage/new', label: 'افزودن بخش' },
          { href: '/admin/homepage-content', label: 'متن معرفی محصولات' },
          { href: '/admin', label: 'داشبورد' },
        ]}
      />

      <div className="card table-card">
        {sections.length > 0 ? (
          <div className="product-grid">
            {sections.map((s) => {
              const img = uploadUrl('homepage', s.image);
              const text = (s.description ?? '').replace(/<[^>]*>/g, '');
              return (
                <div key={s.id} className="product-admin-card">
                  <div className="product-admin-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img ? <img src={img} alt="" /> : <span>بدون عکس</span>}
                  </div>
                  <div className="product-admin-content">
                    <h3>{s.title}</h3>
                    <p className="product-admin-meta">{text.length > 120 ? text.slice(0, 120) + '...' : text}</p>
                    <div className="product-admin-footer">
                      <span className={`status-badge ${s.is_active ? 'active' : 'inactive'}`}>
                        {s.is_active ? 'فعال' : 'غیرفعال'}
                      </span>
                      <span className="sort-badge">ترتیب: {s.sort_order}</span>
                    </div>
                    <div className="product-admin-actions">
                      <Link href={`/admin/homepage/${s.id}`} className="action-btn edit-btn">
                        ویرایش
                      </Link>
                      <ConfirmForm action={deleteSection.bind(null, s.id)} message="این بخش حذف شود؟">
                        <button type="submit" className="action-btn delete-btn">
                          حذف
                        </button>
                      </ConfirmForm>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p>هنوز بخشی برای صفحه اصلی ثبت نشده است.</p>
        )}
      </div>
    </>
  );
}
