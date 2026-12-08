import type { ReactNode } from 'react';
import { requireAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import AdminNav from '@/components/admin/AdminNav';
import { Icons } from '@/components/admin/icons';
import { logoutAction } from '../actions/auth';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const logo = uploadUrl('logo', getSettings().logo);

  const brand = (
    <div className="a-brand">
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" width={36} height={36} />
      ) : (
        <span className="a-brand-mark" aria-hidden="true" />
      )}
      <div>
        <strong>بلوک سازان</strong>
        <span>پنل مدیریت</span>
      </div>
    </div>
  );

  const footer = (
    <>
      <div className="a-user">
        <span className="a-avatar" aria-hidden="true">
          {admin.username.slice(0, 1).toUpperCase()}
        </span>
        <div>
          <strong>{admin.username}</strong>
          <span>مدیر سایت</span>
        </div>
      </div>
      <form action={logoutAction}>
        <button type="submit" className="a-logout">
          <Icons.logout />
          خروج
        </button>
      </form>
    </>
  );

  return (
    <div className="a-app">
      <AdminNav brand={brand} footer={footer} />
      <div className="a-main">
        <header className="a-top">
          <span className="a-top-brand">بلوک سازان</span>
          <a href="/" target="_blank" rel="noopener" className="a-btn ghost small">
            مشاهده سایت
            <Icons.external />
          </a>
        </header>
        <main className="a-content">{children}</main>
      </div>
    </div>
  );
}
