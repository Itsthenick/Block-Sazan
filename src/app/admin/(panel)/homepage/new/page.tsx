import AdminHeader from '@/components/admin/AdminHeader';
import SectionForm from '@/components/admin/SectionForm';

export const metadata = { title: 'افزودن بخش صفحه اصلی' };

export default function NewSectionPage() {
  return (
    <>
      <AdminHeader title="افزودن بخش" subtitle="بخش جدیدی برای صفحه اصلی بسازید." back={{ href: '/admin/homepage', label: 'صفحه اصلی' }} />
      <SectionForm />
    </>
  );
}
