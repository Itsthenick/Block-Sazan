<?php

require_once 'includes/db.php';

function gregorianToJalali($gy, $gm, $gd)
{
    $g_d_m = [0,31,59,90,120,151,181,212,243,273,304,334];

    if ($gy > 1600) {
        $jy = 979;
        $gy -= 1600;
    } else {
        $jy = 0;
        $gy -= 621;
    }

    $gy2 = ($gm > 2) ? ($gy + 1) : $gy;

    $days = (365 * $gy)
        + (int)(($gy2 + 3) / 4)
        - (int)(($gy2 + 99) / 100)
        + (int)(($gy2 + 399) / 400)
        - 80
        + $gd
        + $g_d_m[$gm - 1];

    $jy += 33 * (int)($days / 12053);
    $days %= 12053;

    $jy += 4 * (int)($days / 1461);
    $days %= 1461;

    if ($days > 365) {
        $jy += (int)(($days - 1) / 365);
        $days = ($days - 1) % 365;
    }

    if ($days < 186) {
        $jm = 1 + (int)($days / 31);
        $jd = 1 + ($days % 31);
    } else {
        $jm = 7 + (int)(($days - 186) / 30);
        $jd = 1 + (($days - 186) % 30);
    }

    return sprintf('%04d/%02d/%02d', $jy, $jm, $jd);
}

$settingsStmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);

$lastUpdated = null;

if (!empty($siteSettings['last_updated'])) {
    $timestamp = strtotime($siteSettings['last_updated']);
} else {
    $timestamp = time();
}

$lastUpdated = gregorianToJalali(
    date('Y', $timestamp),
    date('n', $timestamp),
    date('j', $timestamp)
);

$stmt = $pdo->query("
    SELECT *
    FROM products
    WHERE is_active = 1
    AND is_featured = 1
    ORDER BY sort_order ASC
");

$featuredProducts = $stmt->fetchAll(PDO::FETCH_ASSOC);

$sectionsStmt = $pdo->query('
    SELECT *
    FROM homepage_sections
    WHERE is_active = 1
    ORDER BY sort_order ASC, id ASC
');

$homepageSections = $sectionsStmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تولید و فروش بلوک ساختمانی</title>
    <link rel="icon" type="image/png" href="assets/images/favicon.png">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<header class="navbar">
    <div class="container">
        <a href="index.php" class="site-logo">

    <?php if(!empty($siteSettings['logo'])): ?>

        <img
            src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>"
            alt="لوگو"
        >

    <?php else: ?>

        بلوک سازان

    <?php endif; ?>

</a>

        <nav>
            <a href="index.php">خانه</a>
            <a href="products.php">محصولات</a>
            <a href="about.php">درباره ما</a>
            <a href="contact.php">تماس با ما</a>
        </nav>
        <a href="admin/login.php" class="admin-login-btn">
            ورود مدیر
        </a>
    </div>
</header>

<section
    class="hero"
    style="<?php if(!empty($siteSettings['hero_image'])): ?>background:linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.75)), url('uploads/hero/<?php echo htmlspecialchars($siteSettings['hero_image']); ?>');background-size:cover;background-position:center;<?php endif; ?>"
>

    <div class="hero-content">

        <h1>
            <?php echo htmlspecialchars($siteSettings['hero_title'] ?? 'تولید و فروش انواع بلوک ساختمانی'); ?>
        </h1>

        <p>
            <?php echo htmlspecialchars($siteSettings['hero_subtitle'] ?? 'تولید مستقیم از کارخانه با کیفیت بالا و ارسال سریع'); ?>
        </p>

        <div class="hero-buttons">

            <a href="products.php" class="btn">
                مشاهده محصولات
            </a>

            <a href="contact.php" class="btn-outline">
                تماس با ما
            </a>

        </div>

    </div>

</section>

<?php if(count($homepageSections) > 0): ?>

<section class="homepage-sections">

    <div class="container">

        <?php foreach($homepageSections as $index => $section): ?>

            <div class="homepage-block reveal <?php echo $index % 2 ? 'reverse' : ''; ?>">

                <div class="homepage-block-image">
                    <?php if(!empty($section['image'])): ?>
                        <img
                            src="uploads/homepage/<?php echo htmlspecialchars($section['image']); ?>"
                            alt="<?php echo htmlspecialchars($section['title']); ?>"
                        >
                    <?php endif; ?>
                </div>

                <div class="homepage-block-content">
                    <h2><?php echo htmlspecialchars($section['title']); ?></h2>
                    <p><?php echo nl2br(htmlspecialchars($section['description'])); ?></p>
                </div>

            </div>

        <?php endforeach; ?>

    </div>

</section>

<?php endif; ?>

<section class="featured-products reveal">

    <div class="container">

        <h2>محصولات منتخب</h2>

        <div class="products-grid">

<?php if(count($featuredProducts) > 0): ?>

    <?php foreach ($featuredProducts as $product): ?>

        <div class="product-card reveal">

            <?php if (!empty($product['main_image'])): ?>
                <img
                    src="uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>"
                    alt="<?php echo htmlspecialchars($product['title']); ?>"
                >
            <?php endif; ?>

            <h3>
                <?php echo htmlspecialchars($product['title']); ?>
            </h3>

            <p>
                <?php echo htmlspecialchars($product['short_description']); ?>
            </p>

            <a
                href="product.php?id=<?php echo $product['id']; ?>"
                class="product-btn"
            >
                مشاهده جزئیات
            </a>

        </div>

    <?php endforeach; ?>

<?php else: ?>

    <div class="empty-products">
        در حال حاضر محصول منتخبی برای نمایش وجود ندارد.
    </div>

<?php endif; ?>

        </div>

    </div>

</section>

<?php if(
    !empty($siteSettings['workshop_text']) ||
    !empty($siteSettings['location_image']) ||
    !empty($siteSettings['workshop_address'])
): ?>

<section class="workshop-section reveal">

    <div class="container">

        <h2>کارگاه تولید</h2>

        <?php if(!empty($siteSettings['workshop_text'])): ?>

            <p>
                <?php echo nl2br(htmlspecialchars($siteSettings['workshop_text'])); ?>
            </p>

        <?php endif; ?>

        <?php if(!empty($siteSettings['location_image'])): ?>

            <div class="workshop-image">

                <img
                    src="uploads/location/<?php echo htmlspecialchars($siteSettings['location_image']); ?>"
                    alt="کارگاه تولید"
                >

            </div>

        <?php endif; ?>

        <?php if(!empty($siteSettings['workshop_address'])): ?>

            <div class="workshop-address">

                📍
                <?php echo nl2br(htmlspecialchars($siteSettings['workshop_address'])); ?>

            </div>

        <?php endif; ?>

    </div>

</section>

<?php endif; ?>

<section class="features-section reveal">

    <div class="container">

        <div class="feature-card reveal">
            🏭 تولید مستقیم
        </div>

        <div class="feature-card reveal">
            🚚 ارسال سریع
        </div>

        <div class="feature-card reveal">
            ⭐ کیفیت بالا
        </div>

        <div class="feature-card reveal">
            💰 قیمت رقابتی
        </div>

    </div>

</section>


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

<script>
document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.querySelector('.navbar');

    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {

        reveals.forEach((item) => {

            const top = item.getBoundingClientRect().top;

            if(top < window.innerHeight - 100){
                item.classList.add('active');
            }

        });

    };

    revealOnScroll();

    window.addEventListener('scroll', () => {

        if(window.scrollY > 50){
            navbar.classList.add('scrolled');
        }else{
            navbar.classList.remove('scrolled');
        }

        revealOnScroll();

    });

});
</script>

</body>
</html>