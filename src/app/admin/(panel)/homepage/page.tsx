import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { Empty } from '@/components/admin/Field';
import { Icons } from '@/components/admin/icons';
import { db, type HomepageSection } from '@/lib/db';
import { toFa } from '@/lib/format';
import { uploadUrl } from '@/lib/uploads';
import { deleteSection } from '../../actions/content';

export const metadata = { title: 'صفحه اصلی' };

export default function HomepageSectionsPage() {
  const sections = db
    .prepare('SELECT * FROM homepage_sections ORDER BY sort_order ASC, id DESC')
    .all() as HomepageSection[];

  return (
    <>
      <AdminHeader
        title="صفحه اصلی"
        subtitle="بخش‌های تصویری و متنی که زیر بالای صفحه اول نمایش داده می‌شوند."
        links={[
          { href: '/admin/homepage-content', label: 'متن معرفی محصولات', icon: 'edit' },
          { href: '/admin/homepage/new', label: 'افزودن بخش', primary: true, icon: 'plus' },
        ]}
      />

      <section className="a-card flush">
        {sections.length > 0 ? (
          <>
            <div className="a-count">{toFa(sections.length)} بخش</div>
            <div className="a-tiles">
              {sections.map((s) => {
                const img = uploadUrl('homepage', s.image);
                const text = (s.description ?? '').replace(/<[^>]*>/g, '');
                return (
                  <div key={s.id} className="a-tile">
                    <div className="a-tile-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {img ? <img src={img} alt="" /> : <span>بدون تصویر</span>}
                    </div>
                    <div className="a-tile-body">
                      <div className="a-tile-meta">
                        <span className={`a-badge ${s.is_active ? 'on' : 'off'}`}>{s.is_active ? 'فعال' : 'مخفی'}</span>
                        <span className="a-badge">ترتیب {toFa(s.sort_order)}</span>
                      </div>
                      <h3>{s.title}</h3>
                      {text && <p>{text.length > 110 ? text.slice(0, 110) + '…' : text}</p>}
                      <div className="a-tile-actions">
                        <Link href={`/admin/homepage/${s.id}`} className="a-icon-btn">
                          <Icons.edit /> ویرایش
                        </Link>
                        <ConfirmForm action={deleteSection.bind(null, s.id)} title="حذف بخش" message={`بخش «${s.title}» حذف می‌شود.`}>
                          <button type="submit" className="a-icon-btn danger delete-btn" aria-label={`حذف ${s.title}`}>
                            <Icons.trash />
                          </button>
                        </ConfirmForm>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <Empty
            title="هنوز بخشی برای صفحه اصلی نیست"
            text="با افزودن بخش، می‌توانید مزیت‌ها یا معرفی‌های تصویری را در صفحه اول نشان دهید."
            action={
              <Link href="/admin/homepage/new" className="a-btn primary small">
                افزودن بخش
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}
