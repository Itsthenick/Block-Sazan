import type { Metadata } from 'next';
import { getSettings } from '@/lib/db';
import { uploadUrl } from '@/lib/uploads';
import Nl2br from '@/components/Nl2br';
import BlockSection from '@/components/site/BlockSection';

const DEFAULT_VALUES = [
  { title: 'کیفیت تولید', text: 'استفاده از مواد اولیه مناسب و کنترل دقیق فرایند تولید.' },
  { title: 'تنوع محصولات', text: 'تولید انواع بلوک برای نیازهای متفاوت پروژه‌های ساختمانی.' },
  { title: 'تحویل منظم', text: 'هماهنگی دقیق برای آماده‌سازی و ارسال سفارش‌ها در زمان مناسب.' },
  { title: 'مشاوره مستقیم', text: 'پاسخ‌گویی و راهنمایی برای انتخاب محصول مناسب هر پروژه.' },
];

const pick = (v: string | null | undefined, fallback: string) => (v && v.trim() !== '' ? v : fallback);

export async function generateMetadata(): Promise<Metadata> {
  return { title: `${pick(getSettings().about_hero_title, 'درباره بلوک سازان')} | بلوک سازان` };
}

export default function AboutPage() {
  const s = getSettings();
  const heroTitle = pick(s.about_hero_title, 'درباره بلوک سازان');
  const heroSubtitle = pick(
    s.about_hero_subtitle,
    'تولیدکننده انواع بلوک ساختمانی با تمرکز بر کیفیت، دوام و تحویل به‌موقع.'
  );
  const title = pick(s.about_title, 'ساختن با کیفیت، همکاری با اطمینان');
  const text = pick(
    s.about_text,
    'مجموعه بلوک سازان با تجربه در زمینه تولید انواع بلوک‌های ساختمانی، تلاش می‌کند محصولاتی مقاوم، استاندارد و مناسب پروژه‌های مختلف ارائه دهد. هدف ما ایجاد یک همکاری مطمئن و پاسخ‌گویی دقیق به نیاز مشتریان است.'
  );
  const values = DEFAULT_VALUES.map((d, i) => ({
    title: pick(s[`about_feature_${i + 1}_title`], d.title),
    text: pick(s[`about_feature_${i + 1}_text`], d.text),
  }));
  const img = uploadUrl('about', s.about_image);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>{heroTitle}</h1>
          <p className="lead">
            <Nl2br text={heroSubtitle} />
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-intro">
          <div className="about-img">
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img} alt={title} />
            ) : (
              <div className="on-dark" style={{ height: '100%', display: 'grid', placeItems: 'center' }}>
                <BlockSection />
              </div>
            )}
          </div>
          <div className="prose">
            <h2>{title}</h2>
            <p style={{ marginTop: 14 }}>
              <Nl2br text={text} />
            </p>
            <p className="about-note">
              <strong>هدف ما:</strong> ارائه محصولی مطمئن و تجربه‌ای ساده و حرفه‌ای برای مشتریان.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--slab">
        <div className="wrap">
          <div className="section-head">
            <h2>مزیت‌های بلوک سازان</h2>
          </div>
          <div className="values">
            {values.map((v) => (
              <div key={v.title}>
                <h3>{v.title}</h3>
                <p>
                  <Nl2br text={v.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
