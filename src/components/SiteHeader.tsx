import Link from 'next/link';
import { uploadUrl } from '@/lib/uploads';
import NavLinks from './NavLinks';
import type { SiteSettings } from '@/lib/db';

export default function SiteHeader({ settings }: { settings: SiteSettings }) {
  const logo = uploadUrl('logo', settings.logo);
  return (
    <header className="navbar">
      <div className="container">
        <Link href="/" className="site-logo">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt="لوگوی بلوک سازان" />
          ) : (
            <span className="site-logo-text">بلوک سازان</span>
          )}
        </Link>

        <NavLinks />

        <a href="/admin/login" className="admin-login-btn">
          ورود مدیر
        </a>
      </div>
    </header>
  );
}
