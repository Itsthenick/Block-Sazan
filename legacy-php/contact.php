<?php
require_once 'includes/db.php';
$settingsStmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تماس با ما | بلوک سازان</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/png" href="assets/images/favicon.png">
</head>
<body>

<!-- Navbar -->
<header class="contact-navbar" id="contactNavbar">
    <div class="contact-navbar-inner">
        <div class="contact-navbar-logo">
            <a href="index.php">
                <?php if (!empty($siteSettings['logo'])): ?>
                    <img src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>" alt="لوگو">
                <?php else: ?>
                    <span>بلوک سازان</span>
                <?php endif; ?>
            </a>
        </div>

        <nav class="contact-navbar-menu">
            <a href="index.php">خانه</a>
            <a href="products.php">محصولات</a>
            <a href="about.php">درباره ما</a>
            <a href="contact.php" class="active">تماس با ما</a>
        </nav>

        <div class="contact-navbar-action">
            <a href="admin/login.php">ورود مدیر</a>
        </div>
    </div>
</header>

<!-- Hero Section -->
<section class="hero-contact">
    <div class="hero-content">
        <span class="badge">ارتباط با ما</span>
        <h1>همیشه آماده پاسخ‌گویی هستیم</h1>
        <p>
            برای دریافت قیمت، مشاوره و هرگونه سوال، از راه‌های زیر با ما در ارتباط باشید. تیم ما در کوتاه‌ترین زمان پاسخگوی شماست.
        </p>
    </div>
</section>

<!-- Contact Main Section -->
<main class="contact-main">
    <div class="contact-columns">
        <!-- Right Column: Contact Info -->
        <div class="contact-info">
            <h2>راه‌های ارتباطی</h2>
            <div class="contact-cards">
                <?php if (!empty($siteSettings['phone'])): ?>
                <div class="contact-card">
                    <div class="card-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 22 2 13.93 2 4.5A1 1 0 013 3.5h3.5a1 1 0 011 1c0 1.35.27 2.67.76 3.88a1 1 0 01-.21 1.11l-2.2 2.2z" stroke="#2563eb" stroke-width="1.5"/></svg>
                    </div>
                    <div>
                        <div class="card-title">شماره تماس</div>
                        <div class="card-value"><?php echo htmlspecialchars($siteSettings['phone']); ?></div>
                    </div>
                </div>
                <?php endif; ?>
                <?php if (!empty($siteSettings['email'])): ?>
                <div class="contact-card">
                    <div class="card-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v16H4V4zm0 0l8 8 8-8" stroke="#2563eb" stroke-width="1.5"/></svg>
                    </div>
                    <div>
                        <div class="card-title">ایمیل</div>
                        <div class="card-value"><?php echo htmlspecialchars($siteSettings['email']); ?></div>
                    </div>
                </div>
                <?php endif; ?>
                <?php if (!empty($siteSettings['workshop_address'])): ?>
                <div class="contact-card">
                    <div class="card-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-6.5 8-12A8 8 0 004 10c0 5.5 8 12 8 12zm0-10a2 2 0 100-4 2 2 0 000 4z" stroke="#2563eb" stroke-width="1.5"/></svg>
                    </div>
                    <div>
                        <div class="card-title">آدرس</div>
                        <div class="card-value"><?php echo nl2br(htmlspecialchars($siteSettings['workshop_address'])); ?></div>
                    </div>
                </div>
                <?php endif; ?>
            </div>
        </div>
        <!-- Left Column: Socials -->
        <div class="contact-socials">
            <h2>شبکه‌های اجتماعی</h2>
            <div class="social-cards">
                <?php if (!empty($siteSettings['instagram'])): ?>
                <a class="social-card instagram" href="<?php echo htmlspecialchars($siteSettings['instagram']); ?>" target="_blank">
                    <span class="social-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="6" stroke="#e1306c" stroke-width="1.5"/><circle cx="12" cy="12" r="4" stroke="#e1306c" stroke-width="1.5"/><circle cx="17" cy="7" r="1" fill="#e1306c"/></svg>
                    </span>
                    <span class="social-label">اینستاگرام</span>
                </a>
                <?php endif; ?>
                <?php if (!empty($siteSettings['telegram'])): ?>
                <a class="social-card telegram" href="<?php echo htmlspecialchars($siteSettings['telegram']); ?>" target="_blank">
                    <span class="social-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M22 4L11 13" stroke="#229ed9" stroke-width="1.5"/><path d="M22 4L15.5 22l-4.5-7.5-7.5-2.5L22 4z" stroke="#229ed9" stroke-width="1.5"/></svg>
                    </span>
                    <span class="social-label">تلگرام</span>
                </a>
                <?php endif; ?>
                <?php if (!empty($siteSettings['whatsapp'])): ?>
                <a class="social-card whatsapp" href="<?php echo htmlspecialchars($siteSettings['whatsapp']); ?>" target="_blank">
                    <span class="social-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#25d366" stroke-width="1.5"/><path d="M8 10c.5 2 2.5 4 4.5 4.5M16 16c-1.5-2-4-4.5-6-6" stroke="#25d366" stroke-width="1.5"/></svg>
                    </span>
                    <span class="social-label">واتساپ</span>
                </a>
                <?php endif; ?>
                <?php if (!empty($siteSettings['bale'])): ?>
                <a class="social-card bale" href="<?php echo htmlspecialchars($siteSettings['bale']); ?>" target="_blank">
                    <span class="social-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#0065ff" stroke-width="1.5"/><path d="M8 13l2.5 2.5L16 10" stroke="#0065ff" stroke-width="1.5"/></svg>
                    </span>
                    <span class="social-label">بله</span>
                </a>
                <?php endif; ?>
                <?php if (!empty($siteSettings['rubika'])): ?>
                <a class="social-card rubika" href="<?php echo htmlspecialchars($siteSettings['rubika']); ?>" target="_blank">
                    <span class="social-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="6" stroke="#3b5998" stroke-width="1.5"/><circle cx="12" cy="12" r="4" stroke="#3b5998" stroke-width="1.5"/></svg>
                    </span>
                    <span class="social-label">روبیکا</span>
                </a>
                <?php endif; ?>
            </div>
        </div>
    </div>
</main>

<?php if (!empty($siteSettings['location_image'])): ?>
<section class="location-section">
    <h2>موقعیت کارگاه</h2>
    <div class="location-card">
        <img src="uploads/location/<?php echo htmlspecialchars($siteSettings['location_image']); ?>" alt="لوکیشن کارگاه">
    </div>
</section>
<?php endif; ?>

<!-- Footer -->
<footer class="footer">
    <div class="footer-container">
        <div class="footer-about">
            <?php if (!empty($siteSettings['logo'])): ?>
                <img src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>" alt="لوگو" class="footer-logo">
            <?php else: ?>
                <span class="footer-logo-text">بلوک سازان</span>
            <?php endif; ?>
            <p>
                <?php echo !empty($siteSettings['description']) ? htmlspecialchars($siteSettings['description']) : 'تولیدکننده انواع بلوک سبک و سنگین، آماده ارائه خدمات به سراسر کشور.'; ?>
            </p>
        </div>
        <div class="footer-links">
            <h3>دسترسی سریع</h3>
            <ul>
                <li><a href="index.php">خانه</a></li>
                <li><a href="products.php">محصولات</a></li>
                <li><a href="about.php">درباره ما</a></li>
                <li><a href="contact.php">تماس با ما</a></li>
            </ul>
        </div>
        <div class="footer-contact">
            <h3>ارتباط</h3>
            <ul>
                <?php if (!empty($siteSettings['phone'])): ?>
                <li><span>تلفن:</span> <?php echo htmlspecialchars($siteSettings['phone']); ?></li>
                <?php endif; ?>
                <?php if (!empty($siteSettings['email'])): ?>
                <li><span>ایمیل:</span> <?php echo htmlspecialchars($siteSettings['email']); ?></li>
                <?php endif; ?>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <span>© <?php echo date('Y'); ?> بلوک سازان. تمامی حقوق محفوظ است.</span>
    </div>
</footer>

<!-- Embedded Modern CSS -->
<style>
body {
    font-family: 'Vazirmatn', 'Tahoma', Arial, sans-serif;
    background: #f7fafc;
    color: #222;
    margin: 0;
    padding: 0;
}
a { color: inherit; text-decoration: none; }

.contact-navbar {
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 1000;
    background: rgba(255,255,255,.96);
    border-bottom: 1px solid #e5e7eb;
    box-shadow: 0 4px 18px rgba(15,23,42,.06);
    backdrop-filter: blur(12px);
}

.contact-navbar-inner {
    position: relative;
    width: min(100% - 32px, 1200px);
    height: 76px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.contact-navbar-logo,
.contact-navbar-action {
    width: 180px;
    flex: 0 0 180px;
    display: flex;
    align-items: center;
}

.contact-navbar-logo {
    justify-content: flex-start;
}

.contact-navbar-action {
    justify-content: flex-end;
}

.contact-navbar-logo img {
    display: block;
    max-width: 150px;
    max-height: 52px;
    width: auto;
    height: auto;
    object-fit: contain;
}

.contact-navbar-logo span {
    color: #0f172a;
    font-size: 22px;
    font-weight: 900;
}

.contact-navbar-menu {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 8px;
    margin: 0;
    white-space: nowrap;
    background: #fff;
    border: 1px solid #eef2f7;
    border-radius: 18px;
    box-shadow: 0 8px 25px rgba(15,23,42,.06);
}

.contact-navbar-menu a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 42px;
    padding: 0 16px;
    color: #334155;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 800;
    transition: .2s ease;
}

.contact-navbar-menu a:hover,
.contact-navbar-menu a.active {
    color: #2563eb;
    background: #eff6ff;
}

.contact-navbar-action a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 18px;
    color: #fff;
    background: #2563eb;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 800;
    box-shadow: 0 8px 20px rgba(37,99,235,.2);
}

.contact-navbar-action a:hover {
    background: #1d4ed8;
}

/* Hero Section */
.hero-contact {
    background: linear-gradient(90deg, #2563eb 0%, #60a5fa 100%);
    color: #fff;
    padding: 3.5rem 0 2.5rem 0;
    text-align: center;
    position: relative;
    overflow: hidden;
}
.hero-content .badge {
    background: rgba(255,255,255,0.18);
    color: #fff;
    font-size: 0.95rem;
    padding: 0.25em 1.1em;
    border-radius: 999px;
    display: inline-block;
    margin-bottom: 1.1em;
    font-weight: 500;
    letter-spacing: 0.02em;
}
.hero-content h1 {
    font-size: 2.1rem;
    font-weight: bold;
    margin-bottom: 0.7em;
    letter-spacing: -0.01em;
}
.hero-content p {
    font-size: 1.18rem;
    color: #e0e7ef;
    margin: 0 auto;
    max-width: 540px;
    line-height: 2;
}

/* Main Contact Section */
.contact-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 1.5rem 1.5rem;
}
.contact-columns {
    display: flex;
    gap: 2.2rem;
    align-items: flex-start;
}
.contact-info, .contact-socials {
    flex: 1 1 0;
}
.contact-info h2,
.contact-socials h2 {
    font-size: 1.35rem;
    margin-bottom: 1.1rem;
    color: #2563eb;
    font-weight: 600;
}
.contact-cards, .social-cards {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
}
.contact-card,
.social-card {
    display: flex;
    align-items: center;
    gap: 1.1rem;
    padding: 1.1rem 1.2rem;
    border-radius: 16px;
    background: rgba(255,255,255,0.9);
    box-shadow: 0 2px 12px rgba(37,99,235,0.06);
    transition: box-shadow 0.2s, transform 0.14s;
    cursor: pointer;
    border: 1.5px solid #e5e7eb;
}
.contact-card:hover,
.social-card:hover {
    box-shadow: 0 6px 24px rgba(37,99,235,0.14);
    transform: translateY(-2px) scale(1.02);
    border-color: #2563eb32;
}
.contact-card .card-icon,
.social-card .social-icon {
    min-width: 38px;
    min-height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #e8f0fe;
    border-radius: 50%;
}
.contact-card .card-title {
    font-weight: 600;
    font-size: 1.07rem;
    color: #2563eb;
}
.contact-card .card-value {
    font-size: 1.02rem;
    color: #222;
    margin-top: 0.3em;
}
.social-card {
    background: rgba(255,255,255,0.93);
    color: #444;
    font-weight: 500;
    font-size: 1.07rem;
    gap: 1.1rem;
    border: 1.5px solid #e5e7eb;
    transition: border 0.18s, background 0.18s;
}
.social-card.instagram:hover { border-color: #e1306c; background: #fff0f6; }
.social-card.telegram:hover { border-color: #229ed9; background: #e6f6fd; }
.social-card.whatsapp:hover { border-color: #25d366; background: #e7fcf2; }
.social-card.bale:hover { border-color: #0065ff; background: #e6f0ff; }
.social-card.rubika:hover { border-color: #3b5998; background: #f0f4ff; }
.social-card .social-label {
    font-size: 1.05rem;
}

/* Location Section */
.location-section {
    max-width: 900px;
    margin: 2.5rem auto 0 auto;
    padding: 1.5rem 1rem 2.5rem 1rem;
    text-align: center;
}
.location-section h2 {
    color: #2563eb;
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 1.3rem;
}
.location-card {
    display: inline-block;
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 2px 18px rgba(37,99,235,0.10);
    padding: 1.2rem;
}
.location-card img {
    max-width: 400px;
    width: 100%;
    border-radius: 12px;
    object-fit: cover;
    display: block;
}

/* Footer */
.footer {
    background: #0f172a;
    color: #e0e7ef;
    padding: 2.3rem 1.5rem 0.8rem 1.5rem;
    margin-top: 2.5rem;
}
.footer-container {
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
    gap: 2.5rem;
    flex-wrap: wrap;
    align-items: flex-start;
}
.footer-about {
    flex: 2 1 0;
    min-width: 220px;
}
.footer-logo {
    height: 38px;
    margin-bottom: 0.7em;
    border-radius: 7px;
    background: #fff;
    display: block;
}
.footer-logo-text {
    font-size: 1.25rem;
    font-weight: bold;
    color: #2563eb;
    margin-bottom: 0.7em;
    display: block;
}
.footer-about p {
    font-size: 1.04rem;
    color: #e0e7ef;
    margin: 0;
}
.footer-links, .footer-contact {
    flex: 1 1 0;
    min-width: 170px;
}
.footer-links h3,
.footer-contact h3 {
    font-size: 1.07rem;
    color: #60a5fa;
    margin-bottom: 0.8em;
    font-weight: 600;
}
.footer-links ul,
.footer-contact ul {
    list-style: none;
    padding: 0;
    margin: 0;
}
.footer-links ul li,
.footer-contact ul li {
    margin-bottom: 0.7em;
    font-size: 1.01rem;
}
.footer-links ul li a {
    color: #e0e7ef;
    transition: color 0.18s;
}
.footer-links ul li a:hover {
    color: #2563eb;
}
.footer-contact ul li span {
    color: #60a5fa;
    font-weight: 500;
}
.footer-bottom {
    text-align: center;
    font-size: 0.98rem;
    color: #a0aec0;
    margin: 1.6rem 0 0.1rem 0;
    border-top: 1px solid #334155;
    padding-top: 0.7rem;
}

/* Responsive */
@media (max-width: 900px) {
    .contact-columns {
        flex-direction: column;
        gap: 2.5rem;
    }
    .footer-container {
        flex-direction: column;
        gap: 1.8rem;
    }
}
@media (max-width: 600px) {
    .contact-navbar-inner {
        width: min(100% - 20px, 1200px);
        min-height: 76px;
        height: auto;
        padding: 10px 0;
        flex-wrap: wrap;
        gap: 10px;
    }

    .contact-navbar-logo,
    .contact-navbar-action {
        width: auto;
        flex: 0 0 auto;
    }

    .contact-navbar-menu {
        position: static;
        order: 3;
        width: 100%;
        transform: none;
        flex-wrap: wrap;
        gap: 6px;
    }

    .contact-navbar-menu a {
        min-height: 38px;
        padding: 0 11px;
        font-size: 14px;
    }
    .hero-content h1 {
        font-size: 1.35rem;
    }
    .contact-main {
        padding: 1.1rem 0.5rem 1.2rem 0.5rem;
    }
    .location-card img {
        max-width: 98vw;
    }
}
</style>

<!-- Navbar scroll script -->
<script>
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('contactNavbar');

    window.addEventListener('scroll', function () {
        navbar.style.boxShadow = window.scrollY > 18
            ? '0 8px 28px rgba(15,23,42,.10)'
            : '0 4px 18px rgba(15,23,42,.06)';
    });
});
</script>
</body>
</html>