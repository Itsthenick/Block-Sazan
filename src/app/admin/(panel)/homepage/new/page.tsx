import AdminHeader from '@/components/admin/AdminHeader';
import SectionForm from '@/components/admin/SectionForm';

export const metadata = { title: 'افزودن بخش صفحه اصلی' };

export default function NewSectionPage() {
  return (
    <>
      <AdminHeader
        title="افزودن بخش جدید"
        subtitle="بخش جدید برای صفحه اصلی ایجاد کنید."
        links={[{ href: '/admin/homepage', label: 'بازگشت' }]}
      />
      <SectionForm />
    </>
  );
}
