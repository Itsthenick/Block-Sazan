import { notFound } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import SectionForm from '@/components/admin/SectionForm';
import { db, type HomepageSection } from '@/lib/db';

export const metadata = { title: 'ویرایش بخش صفحه اصلی' };

export default async function EditSectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const section = db.prepare('SELECT * FROM homepage_sections WHERE id = ?').get(Number(id)) as
    | HomepageSection
    | undefined;
  if (!section) notFound();

  return (
    <>
      <AdminHeader title={section.title} subtitle="ویرایش بخش صفحه اصلی" back={{ href: '/admin/homepage', label: 'صفحه اصلی' }} />
      <SectionForm section={section} />
    </>
  );
}
