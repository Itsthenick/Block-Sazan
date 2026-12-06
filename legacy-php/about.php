

<?php

require_once 'includes/db.php';

$settingsStmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);

if (!$siteSettings) {
    die('تنظیمات سایت پیدا نشد.');
}

$heroTitle = trim($siteSettings['about_hero_title'] ?? '') !== ''
    ? $siteSettings['about_hero_title']
    : 'درباره بلوک سازان';

$heroSubtitle = trim($siteSettings['about_hero_subtitle'] ?? '') !== ''
    ? $siteSettings['about_hero_subtitle']
    : 'تولیدکننده انواع بلوک ساختمانی با تمرکز بر کیفیت، دوام و تحویل به‌موقع.';

$aboutTitle = trim($siteSettings['about_title'] ?? '') !== ''
    ? $siteSettings['about_title']
    : 'ساختن با کیفیت، همکاری با اطمینان';

$aboutText = trim($siteSettings['about_text'] ?? '') !== ''
    ? $siteSettings['about_text']
    : 'مجموعه بلوک سازان با تجربه در زمینه تولید انواع بلوک‌های ساختمانی، تلاش می‌کند محصولاتی مقاوم، استاندارد و مناسب پروژه‌های مختلف ارائه دهد. هدف ما ایجاد یک همکاری مطمئن و پاسخ‌گویی دقیق به نیاز مشتریان است.';

$features = [
    [
        'title' => $siteSettings['about_feature_1_title'] ?? '',
        'text' => $siteSettings['about_feature_1_text'] ?? '',
        'number' => '01'
    ],
    [
        'title' => $siteSettings['about_feature_2_title'] ?? '',
        'text' => $siteSettings['about_feature_2_text'] ?? '',
        'number' => '02'
    ],
    [
        'title' => $siteSettings['about_feature_3_title'] ?? '',
        'text' => $siteSettings['about_feature_3_text'] ?? '',
        'number' => '03'
    ],
    [
        'title' => $siteSettings['about_feature_4_title'] ?? '',
        'text' => $siteSettings['about_feature_4_text'] ?? '',
        'number' => '04'
    ]
];

$defaultFeatures = [
    ['title' => 'کیفیت تولید', 'text' => 'استفاده از مواد اولیه مناسب و کنترل دقیق فرایند تولید.'],
    ['title' => 'تنوع محصولات', 'text' => 'تولید انواع بلوک برای نیازهای متفاوت پروژه‌های ساختمانی.'],
    ['title' => 'تحویل منظم', 'text' => 'هماهنگی دقیق برای آماده‌سازی و ارسال سفارش‌ها در زمان مناسب.'],
    ['title' => 'مشاوره مستقیم', 'text' => 'پاسخ‌گویی و راهنمایی برای انتخاب محصول مناسب هر پروژه.']
];

foreach ($features as $index => $feature) {
    if (trim($feature['title']) === '') {
        $features[$index]['title'] = $defaultFeatures[$index]['title'];
    }

    if (trim($feature['text']) === '') {
        $features[$index]['text'] = $defaultFeatures[$index]['text'];
    }
}

$ctaTitle = trim($siteSettings['about_cta_title'] ?? '') !== ''
    ? $siteSettings['about_cta_title']
    : 'برای شروع همکاری آماده‌ایم';

$ctaText = trim($siteSettings['about_cta_text'] ?? '') !== ''
    ? $siteSettings['about_cta_text']
    : 'برای دریافت مشاوره، استعلام قیمت و ثبت سفارش با ما در تماس باشید.';
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($heroTitle); ?> | بلوک سازان</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/png" href="assets/images/favicon.png">
</head>
<body>

<header class="navbar">
    <div class="container">

        <a href="index.php" class="site-logo">
            <?php if (!empty($siteSettings['logo'])): ?>
                <img
                    src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>"
                    alt="لوگو"
                >
            <?php else: ?>
                <span class="site-logo-text">بلوک سازان</span>
            <?php endif; ?>
        </a>

        <nav>
            <a href="index.php">خانه</a>
            <a href="products.php">محصولات</a>
            <a href="about.php" class="active">درباره ما</a>
            <a href="contact.php">تماس با ما</a>
        </nav>

        <a href="admin/login.php" class="admin-login-btn">ورود مدیر</a>

    </div>
</header>

<main class="about-page">

    <section class="about-hero">
        <div class="container">
            <div class="about-hero-content">
                <span class="eyebrow">درباره مجموعه</span>
                <h1><?php echo htmlspecialchars($heroTitle); ?></h1>
                <p><?php echo nl2br(htmlspecialchars($heroSubtitle)); ?></p>
            </div>
        </div>
    </section>

    <section class="about-intro-section">
        <div class="container">
            <div class="about-intro-grid">

                <div class="about-image-card">
                    <?php if (!empty($siteSettings['about_image'])): ?>
                        <img
                            src="uploads/about/<?php echo htmlspecialchars($siteSettings['about_image']); ?>"
                            alt="<?php echo htmlspecialchars($aboutTitle); ?>"
                        >
                    <?php else: ?>
                        <div class="about-image-placeholder">
                            <span>بلوک سازان</span>
                            <small>کیفیت در ساخت، اطمینان در همکاری</small>
                        </div>
                    <?php endif; ?>
                </div>

                <div class="about-intro-content">
                    <span class="section-kicker">معرفی مجموعه</span>
                    <h2><?php echo htmlspecialchars($aboutTitle); ?></h2>
                    <div class="about-text">
                        <?php echo nl2br(htmlspecialchars($aboutText)); ?>
                    </div>

                    <div class="about-highlight">
                        <strong>هدف ما</strong>
                        <p>ارائه محصولی مطمئن و ایجاد تجربه‌ای ساده و حرفه‌ای برای مشتریان.</p>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <section class="about-features-section">
        <div class="container">

            <div class="section-heading center">
                <span>چرا ما</span>
                <h2>مزیت‌های بلوک سازان</h2>
                <p>چهار اصل مهمی که مسیر همکاری ما با مشتریان را شکل می‌دهد.</p>
            </div>

            <div class="about-features-grid">
                <?php foreach ($features as $feature): ?>
                    <article class="about-feature-card">
                        <span class="feature-number">
                            <?php echo htmlspecialchars($feature['number']); ?>
                        </span>

                        <h3><?php echo htmlspecialchars($feature['title']); ?></h3>
                        <p><?php echo nl2br(htmlspecialchars($feature['text'])); ?></p>
                    </article>
                <?php endforeach; ?>
            </div>

        </div>
    </section>

    <section class="about-cta-section">
        <div class="container">
            <div class="about-cta-box">
                <div>
                    <span>ارتباط با ما</span>
                    <h2><?php echo htmlspecialchars($ctaTitle); ?></h2>
                    <p><?php echo nl2br(htmlspecialchars($ctaText)); ?></p>
                </div>

                <a href="contact.php" class="about-cta-btn">تماس با ما</a>
            </div>
        </div>
    </section>

</main>

<footer class="premium-footer">

    <div class="footer-glow"></div>

    <div class="container">

        <div class="footer-grid">

            <div>
                <h2>بلوک سازان</h2>

                <p>
                    تولید و فروش انواع بلوک ساختمانی با کیفیت بالا،
                    ارسال سریع و پشتیبانی کامل پروژه‌های ساختمانی.
                </p>
            </div>

            <div>
    <h3>شبکه های اجتماعی</h3>

    <?php if(!empty($siteSettings['instagram'])): ?>
        <a href="<?php echo htmlspecialchars($siteSettings['instagram']); ?>" target="_blank">
            📷 اینستاگرام
        </a>
    <?php endif; ?>

    <?php if(!empty($siteSettings['telegram'])): ?>
        <a href="<?php echo htmlspecialchars($siteSettings['telegram']); ?>" target="_blank">
            ✈ تلگرام
        </a>
    <?php endif; ?>

    <?php if(!empty($siteSettings['whatsapp'])): ?>
        <a href="<?php echo htmlspecialchars($siteSettings['whatsapp']); ?>" target="_blank">
            💬 واتساپ
        </a>
    <?php endif; ?>

    <?php if(!empty($siteSettings['bale'])): ?>
        <a href="<?php echo htmlspecialchars($siteSettings['bale']); ?>" target="_blank">
            🟦 بله
        </a>
    <?php endif; ?>

    <?php if(!empty($siteSettings['rubika'])): ?>
        <a href="<?php echo htmlspecialchars($siteSettings['rubika']); ?>" target="_blank">
            🔵 روبیکا
        </a>
    <?php endif; ?>
</div>

            <div>
    <h3>ارتباط با ما</h3>

    <p>📍 تبریز</p>

    <?php if(!empty($siteSettings['phone'])): ?>
        <p>📞 <?php echo htmlspecialchars($siteSettings['phone']); ?></p>
    <?php endif; ?>

    <?php if(!empty($siteSettings['email'])): ?>
        <p>✉ <?php echo htmlspecialchars($siteSettings['email']); ?></p>
    <?php endif; ?>
</div>
        </div>

        <div class="footer-bottom">

            <span>© 2026 تمامی حقوق محفوظ است</span>

            <?php if($lastUpdated): ?>
                <span>
                    آخرین بروزرسانی: <?php echo $lastUpdated; ?>
                </span>
            <?php endif; ?>

            <a href="https://noxfolio.ir" target="_blank">
                طراحی و توسعه توسط noxfolio.ir
            </a>

        </div>

    </div>

</footer>

<style>
.about-page {
    background: #f8fafc;
}

.about-hero {
    margin-top: -120px;
    padding: 190px 0 105px;
    color: #fff;
    text-align: center;
    background:
        radial-gradient(circle at 12% 20%, rgba(255, 255, 255, .18), transparent 30%),
        radial-gradient(circle at 88% 0%, rgba(96, 165, 250, .35), transparent 32%),
        linear-gradient(135deg, #2563eb 0%, #1d4ed8 48%, #0f172a 100%);
}

.about-hero-content {
    max-width: 800px;
    margin: 0 auto;
}

.eyebrow {
    display: inline-flex;
    padding: 8px 16px;
    margin-bottom: 20px;
    border: 1px solid rgba(255, 255, 255, .24);
    border-radius: 999px;
    background: rgba(255, 255, 255, .1);
    backdrop-filter: blur(12px);
    font-size: 14px;
    font-weight: 800;
}

.about-hero h1 {
    margin: 0 0 18px;
    font-size: 58px;
    line-height: 1.35;
    font-weight: 900;
}

.about-hero p {
    max-width: 680px;
    margin: 0 auto;
    color: rgba(255, 255, 255, .84);
    font-size: 19px;
    line-height: 2;
}

.about-intro-section {
    padding: 100px 0;
}

.about-intro-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 70px;
    align-items: center;
}

.about-image-card {
    min-height: 520px;
    padding: 18px;
    background: #fff;
    border: 1px solid #e5eaf2;
    border-radius: 30px;
    overflow: hidden;
    box-shadow: 0 28px 70px rgba(15, 23, 42, .1);
}

.about-image-card img {
    width: 100%;
    height: 100%;
    min-height: 484px;
    display: block;
    object-fit: cover;
    border-radius: 22px;
}

.about-image-placeholder {
    min-height: 484px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 12px;
    color: #fff;
    text-align: center;
    border-radius: 22px;
    background:
        linear-gradient(rgba(15, 23, 42, .18), rgba(15, 23, 42, .18)),
        linear-gradient(135deg, #2563eb, #0f172a);
}

.about-image-placeholder span {
    font-size: 42px;
    font-weight: 900;
}

.about-image-placeholder small {
    color: rgba(255, 255, 255, .8);
    font-size: 15px;
}

.section-kicker,
.section-heading > span {
    display: block;
    margin-bottom: 10px;
    color: #2563eb;
    font-size: 15px;
    font-weight: 900;
}

.about-intro-content h2,
.section-heading h2,
.about-cta-box h2 {
    color: #0f172a;
    font-size: 40px;
    line-height: 1.5;
}

.about-intro-content h2 {
    margin: 0 0 24px;
}

.about-text {
    color: #475569;
    font-size: 17px;
    line-height: 2.25;
}

.about-highlight {
    margin-top: 30px;
    padding: 24px;
    background: #fff;
    border: 1px solid #e5eaf2;
    border-right: 4px solid #2563eb;
    border-radius: 18px;
}

.about-highlight strong {
    display: block;
    margin-bottom: 8px;
    color: #0f172a;
    font-size: 18px;
}

.about-highlight p {
    margin: 0;
    color: #64748b;
    line-height: 1.9;
}

.about-features-section {
    padding: 95px 0;
    background: #fff;
}

.section-heading.center {
    max-width: 700px;
    margin: 0 auto 45px;
    text-align: center;
}

.section-heading h2 {
    margin: 0 0 12px;
}

.section-heading p {
    margin: 0;
    color: #64748b;
    line-height: 1.9;
}

.about-features-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 22px;
}

.about-feature-card {
    position: relative;
    min-height: 240px;
    padding: 28px;
    background: #f8fafc;
    border: 1px solid #e5eaf2;
    border-radius: 22px;
    overflow: hidden;
    transition: .25s ease;
}

.about-feature-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 48px rgba(15, 23, 42, .09);
}

.feature-number {
    display: block;
    margin-bottom: 35px;
    color: #2563eb;
    font-size: 15px;
    font-weight: 900;
}

.about-feature-card h3 {
    margin: 0 0 12px;
    color: #0f172a;
    font-size: 21px;
}

.about-feature-card p {
    margin: 0;
    color: #64748b;
    line-height: 2;
}

.about-cta-section {
    padding: 90px 0;
}

.about-cta-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    padding: 48px;
    color: #fff;
    border-radius: 30px;
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 52%, #0f172a 100%);
    box-shadow: 0 28px 70px rgba(37, 99, 235, .22);
}

.about-cta-box span {
    display: block;
    margin-bottom: 8px;
    color: rgba(255, 255, 255, .72);
    font-weight: 800;
}

.about-cta-box h2 {
    margin: 0 0 10px;
    color: #fff;
}

.about-cta-box p {
    margin: 0;
    color: rgba(255, 255, 255, .82);
    line-height: 1.9;
}

.about-cta-btn {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 54px;
    padding: 0 28px;
    color: #0f172a;
    background: #fff;
    border-radius: 14px;
    text-decoration: none;
    font-weight: 900;
    transition: .25s ease;
}

.about-cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 34px rgba(15, 23, 42, .18);
}

@media (max-width: 1050px) {
    .about-features-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 900px) {
    .about-hero {
        padding: 165px 0 85px;
    }

    .about-hero h1 {
        font-size: 43px;
    }

    .about-intro-grid {
        grid-template-columns: 1fr;
        gap: 45px;
    }

    .about-image-card {
        min-height: 420px;
    }

    .about-image-card img,
    .about-image-placeholder {
        min-height: 384px;
    }

    .about-cta-box {
        align-items: flex-start;
        flex-direction: column;
    }
}

@media (max-width: 600px) {
    .about-hero h1 {
        font-size: 34px;
    }

    .about-hero p {
        font-size: 16px;
    }

    .about-intro-section,
    .about-features-section,
    .about-cta-section {
        padding: 60px 0;
    }

    .about-intro-content h2,
    .section-heading h2,
    .about-cta-box h2 {
        font-size: 30px;
    }

    .about-image-card {
        min-height: 320px;
        padding: 12px;
        border-radius: 22px;
    }

    .about-image-card img,
    .about-image-placeholder {
        min-height: 296px;
        border-radius: 16px;
    }

    .about-features-grid {
        grid-template-columns: 1fr;
    }

    .about-feature-card {
        min-height: auto;
    }

    .about-cta-box {
        padding: 30px;
        border-radius: 22px;
    }

    .about-cta-btn {
        width: 100%;
    }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

    const updateNavbar = () => {
        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    updateNavbar();
    window.addEventListener('scroll', updateNavbar);
});
</script>

</body>
</html>