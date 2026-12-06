import Link from 'next/link';
import type { Metadata } from 'next';
import '@/styles/contact.css';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import Nl2br from '@/components/Nl2br';
import ContactNavbarShadow from '@/components/ContactNavbarShadow';

export const metadata: Metadata = { title: 'تماس با ما | بلوک سازان' };

const safeHref = (v: string | null | undefined) => (v && /^https?:\/\//i.test(v.trim()) ? v.trim() : null);

const SOCIALS = [
  {
    key: 'instagram',
    cls: 'instagram',
    label: 'اینستاگرام',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" stroke="#e1306c" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="#e1306c" strokeWidth="1.5" />
        <circle cx="17" cy="7" r="1" fill="#e1306c" />
      </svg>
    ),
  },
  {
    key: 'telegram',
    cls: 'telegram',
    label: 'تلگرام',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M22 4L11 13" stroke="#229ed9" strokeWidth="1.5" />
        <path d="M22 4L15.5 22l-4.5-7.5-7.5-2.5L22 4z" stroke="#229ed9" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: 'whatsapp',
    cls: 'whatsapp',
    label: 'واتساپ',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#25d366" strokeWidth="1.5" />
        <path d="M8 10c.5 2 2.5 4 4.5 4.5M16 16c-1.5-2-4-4.5-6-6" stroke="#25d366" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: 'bale',
    cls: 'bale',
    label: 'بله',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#0065ff" strokeWidth="1.5" />
        <path d="M8 13l2.5 2.5L16 10" stroke="#0065ff" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: 'rubika',
    cls: 'rubika',
    label: 'روبیکا',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="6" stroke="#3b5998" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="#3b5998" strokeWidth="1.5" />
      </svg>
    ),
  },
] as const;

export default function ContactPage() {
  const s = getSettings();
  const logo = uploadUrl('logo', s.logo);
  const locationImage = uploadUrl('location', s.location_image);

  return (
    <>
      <ContactNavbarShadow />

      <header className="contact-navbar" id="contactNavbar">
        <div className="contact-navbar-inner">
          <div className="contact-navbar-logo">
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {logo ? <img src={logo} alt="لوگو" /> : <span>بلوک سازان</span>}
            </Link>
          </div>
          <nav className="contact-navbar-menu">
            <Link href="/">خانه</Link>
            <Link href="/products">محصولات</Link>
            <Link href="/about">درباره ما</Link>
            <Link href="/contact" className="active">
              تماس با ما
            </Link>
          </nav>
          <div className="contact-navbar-action">
            <a href="/admin/login">ورود مدیر</a>
          </div>
        </div>
      </header>

      <section className="hero-contact">
        <div className="hero-content">
          <span className="badge">ارتباط با ما</span>
          <h1>همیشه آماده پاسخ‌گویی هستیم</h1>
          <p>
            برای دریافت قیمت، مشاوره و هرگونه سوال، از راه‌های زیر با ما در ارتباط باشید. تیم ما در کوتاه‌ترین زمان
            پاسخگوی شماست.
          </p>
        </div>
      </section>

      <main className="contact-main">
        <div className="contact-columns">
          <div className="contact-info">
            <h2>راه‌های ارتباطی</h2>
            <div className="contact-cards">
              {s.phone && (
                <div className="contact-card">
                  <div className="card-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 22 2 13.93 2 4.5A1 1 0 013 3.5h3.5a1 1 0 011 1c0 1.35.27 2.67.76 3.88a1 1 0 01-.21 1.11l-2.2 2.2z"
                        stroke="#2563eb"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="card-title">شماره تماس</div>
                    <div className="card-value">{s.phone}</div>
                  </div>
                </div>
              )}
              {s.email && (
                <div className="contact-card">
                  <div className="card-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16v16H4V4zm0 0l8 8 8-8" stroke="#2563eb" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div>
                    <div className="card-title">ایمیل</div>
                    <div className="card-value">{s.email}</div>
                  </div>
                </div>
              )}
              {s.workshop_address && (
                <div className="contact-card">
                  <div className="card-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 22s8-6.5 8-12A8 8 0 004 10c0 5.5 8 12 8 12zm0-10a2 2 0 100-4 2 2 0 000 4z"
                        stroke="#2563eb"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="card-title">آدرس</div>
                    <div className="card-value">
                      <Nl2br text={s.workshop_address} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="contact-socials">
            <h2>شبکه‌های اجتماعی</h2>
            <div className="social-cards">
              {SOCIALS.map((so) => {
                const href = safeHref(s[so.key]);
                return href ? (
                  <a key={so.key} className={`social-card ${so.cls}`} href={href} target="_blank" rel="noopener noreferrer">
                    <span className="social-icon">{so.icon}</span>
                    <span className="social-label">{so.label}</span>
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </main>

      {locationImage && (
        <section className="location-section">
          <h2>موقعیت کارگاه</h2>
          <div className="location-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={locationImage} alt="لوکیشن کارگاه" />
          </div>
        </section>
      )}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {logo ? <img src={logo} alt="لوگو" className="footer-logo" /> : <span className="footer-logo-text">بلوک سازان</span>}
            <p>{s.description || 'تولیدکننده انواع بلوک سبک و سنگین، آماده ارائه خدمات به سراسر کشور.'}</p>
          </div>

          <div className="footer-links">
            <h3>دسترسی سریع</h3>
            <ul>
              <li><Link href="/">خانه</Link></li>
              <li><Link href="/products">محصولات</Link></li>
              <li><Link href="/about">درباره ما</Link></li>
              <li><Link href="/contact">تماس با ما</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>ارتباط</h3>
            <ul>
              {s.phone && (
                <li>
                  <span>تلفن:</span> {s.phone}
                </li>
              )}
              {s.email && (
                <li>
                  <span>ایمیل:</span> {s.email}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} بلوک سازان. تمامی حقوق محفوظ است.</span>
        </div>
      </footer>
    </>
  );
}
