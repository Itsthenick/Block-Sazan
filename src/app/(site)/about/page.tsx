import Link from 'next/link';
import type { Metadata } from 'next';
import '@/styles/about.css';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import Nl2br from '@/components/Nl2br';

const DEFAULT_FEATURES = [
  { title: 'کیفیت تولید', text: 'استفاده از مواد اولیه مناسب و کنترل دقیق فرایند تولید.' },
  { title: 'تنوع محصولات', text: 'تولید انواع بلوک برای نیازهای متفاوت پروژه‌های ساختمانی.' },
  { title: 'تحویل منظم', text: 'هماهنگی دقیق برای آماده‌سازی و ارسال سفارش‌ها در زمان مناسب.' },
  { title: 'مشاوره مستقیم', text: 'پاسخ‌گویی و راهنمایی برای انتخاب محصول مناسب هر پروژه.' },
];

const pick = (v: string | null | undefined, fallback: string) => (v && v.trim() !== '' ? v : fallback);

export async function generateMetadata(): Promise<Metadata> {
  const s = getSettings();
  return { title: `${pick(s.about_hero_title, 'درباره بلوک سازان')} | بلوک سازان` };
}

export default function AboutPage() {
  const s = getSettings();

  const heroTitle = pick(s.about_hero_title, 'درباره بلوک سازان');
  const heroSubtitle = pick(
    s.about_hero_subtitle,
    'تولیدکننده انواع بلوک ساختمانی با تمرکز بر کیفیت، دوام و تحویل به‌موقع.'
  );
  const aboutTitle = pick(s.about_title, 'ساختن با کیفیت، همکاری با اطمینان');
  const aboutText = pick(
    s.about_text,
    'مجموعه بلوک سازان با تجربه در زمینه تولید انواع بلوک‌های ساختمانی، تلاش می‌کند محصولاتی مقاوم، استاندارد و مناسب پروژه‌های مختلف ارائه دهد. هدف ما ایجاد یک همکاری مطمئن و پاسخ‌گویی دقیق به نیاز مشتریان است.'
  );
  const ctaTitle = pick(s.about_cta_title, 'برای شروع همکاری آماده‌ایم');
  const ctaText = pick(s.about_cta_text, 'برای دریافت مشاوره، استعلام قیمت و ثبت سفارش با ما در تماس باشید.');

  const features = DEFAULT_FEATURES.map((d, i) => ({
    number: String(i + 1).padStart(2, '0'),
    title: pick(s[`about_feature_${i + 1}_title`], d.title),
    text: pick(s[`about_feature_${i + 1}_text`], d.text),
  }));

  const aboutImage = uploadUrl('about', s.about_image);

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="eyebrow">درباره مجموعه</span>
            <h1>{heroTitle}</h1>
            <p>
              <Nl2br text={heroSubtitle} />
            </p>
          </div>
        </div>
      </section>

      <section className="about-intro-section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-image-card">
              {aboutImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={aboutImage} alt={aboutTitle} />
              ) : (
                <div className="about-image-placeholder">
                  <span>بلوک سازان</span>
                  <small>کیفیت در ساخت، اطمینان در همکاری</small>
                </div>
              )}
            </div>

            <div className="about-intro-content">
              <span className="section-kicker">معرفی مجموعه</span>
              <h2>{aboutTitle}</h2>
              <div className="about-text">
                <Nl2br text={aboutText} />
              </div>
              <div className="about-highlight">
                <strong>هدف ما</strong>
                <p>ارائه محصولی مطمئن و ایجاد تجربه‌ای ساده و حرفه‌ای برای مشتریان.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-features-section">
        <div className="container">
          <div className="section-heading center">
            <span>چرا ما</span>
            <h2>مزیت‌های بلوک سازان</h2>
            <p>چهار اصل مهمی که مسیر همکاری ما با مشتریان را شکل می‌دهد.</p>
          </div>
          <div className="about-features-grid">
            {features.map((f) => (
              <article key={f.number} className="about-feature-card">
                <span className="feature-number">{f.number}</span>
                <h3>{f.title}</h3>
                <p>
                  <Nl2br text={f.text} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-box">
            <div>
              <span>ارتباط با ما</span>
              <h2>{ctaTitle}</h2>
              <p>
                <Nl2br text={ctaText} />
              </p>
            </div>
            <Link href="/contact" className="about-cta-btn">
              تماس با ما
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
