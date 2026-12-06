<?php

require_once 'includes/db.php';

$productId = 0;

if (isset($_GET['id']) && ctype_digit($_GET['id'])) {
    $productId = (int) $_GET['id'];
}

if ($productId <= 0) {
    die('محصول نامعتبر است');
}

$settingsStmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);

$productStmt = $pdo->prepare("
    SELECT
        products.*,
        categories.name AS category_name
    FROM products
    LEFT JOIN categories
        ON categories.id = products.category_id
    WHERE products.id = ?
      AND products.is_active = 1
    LIMIT 1
");

$productStmt->execute([$productId]);
$product = $productStmt->fetch(PDO::FETCH_ASSOC);

if (!$product) {
    die('محصول یافت نشد');
}

$galleryStmt = $pdo->prepare("
    SELECT *
    FROM product_images
    WHERE product_id = ?
    ORDER BY id ASC
");

$galleryStmt->execute([$productId]);
$galleryImages = $galleryStmt->fetchAll(PDO::FETCH_ASSOC);

$relatedStmt = $pdo->prepare("
    SELECT *
    FROM products
    WHERE is_active = 1
      AND category_id = ?
      AND id != ?
    ORDER BY sort_order ASC, id DESC
    LIMIT 3
");

$relatedStmt->execute([
    $product['category_id'],
    $product['id']
]);

$relatedProducts = $relatedStmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>
        <?php echo htmlspecialchars($product['title']); ?> | بلوک سازان
    </title>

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
            <a href="about.php">درباره ما</a>
            <a href="contact.php">تماس با ما</a>
        </nav>

        <a href="admin/login.php" class="admin-login-btn">
            ورود مدیر
        </a>

    </div>
</header>

<main class="product-page">

    <section class="product-top-gradient">
        <div class="container">
            <div class="product-top-content">
                <span>جزئیات محصول</span>
                <h1><?php echo htmlspecialchars($product['title']); ?></h1>
                <p>مشاهده مشخصات کامل محصول و ثبت سفارش مستقیم</p>
            </div>
        </div>
    </section>

    <section class="product-hero">
        <div class="container">

            <div class="product-layout">

                <div class="product-gallery">

                    <div class="product-main-image">
                        <?php if (!empty($product['main_image'])): ?>
                            <img
                                id="mainProductImage"
                                src="uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>"
                                alt="<?php echo htmlspecialchars($product['title']); ?>"
                            >
                        <?php else: ?>
                            <div class="product-image-placeholder">
                                تصویری برای این محصول ثبت نشده است
                            </div>
                        <?php endif; ?>
                    </div>

                    <?php if (count($galleryImages) > 0): ?>
                        <div class="gallery-grid">

                            <?php if (!empty($product['main_image'])): ?>
                                <button
                                    type="button"
                                    class="gallery-item active"
                                    data-image="uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>"
                                >
                                    <img
                                        src="uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>"
                                        alt="<?php echo htmlspecialchars($product['title']); ?>"
                                    >
                                </button>
                            <?php endif; ?>

                            <?php foreach ($galleryImages as $image): ?>
                                <button
                                    type="button"
                                    class="gallery-item"
                                    data-image="uploads/products/<?php echo htmlspecialchars($image['image_name']); ?>"
                                >
                                    <img
                                        src="uploads/products/<?php echo htmlspecialchars($image['image_name']); ?>"
                                        alt="تصویر <?php echo htmlspecialchars($product['title']); ?>"
                                    >
                                </button>
                            <?php endforeach; ?>

                        </div>
                    <?php endif; ?>

                </div>

                <div class="product-info">

                    <?php if (!empty($product['category_name'])): ?>
                        <span class="product-badge">
                            <?php echo htmlspecialchars($product['category_name']); ?>
                        </span>
                    <?php endif; ?>

                    <h2><?php echo htmlspecialchars($product['title']); ?></h2>

                    <?php if (!empty($product['dimensions'])): ?>
                        <div class="product-meta">
                            <span>ابعاد محصول</span>
                            <strong><?php echo htmlspecialchars($product['dimensions']); ?></strong>
                        </div>
                    <?php endif; ?>

                    <?php if (!empty($product['short_description'])): ?>
                        <div class="product-short-description">
                            <?php echo nl2br(htmlspecialchars($product['short_description'])); ?>
                        </div>
                    <?php endif; ?>

                    <div class="contact-box">
                        <div>
                            <span class="contact-label">قیمت محصول</span>
                            <h3>برای دریافت قیمت تماس بگیرید</h3>
                            <p>برای استعلام قیمت روز و ثبت سفارش مستقیم با ما در ارتباط باشید.</p>
                        </div>

                        <div class="product-actions">

                            <?php if (!empty($siteSettings['phone'])): ?>
                                <a
                                    href="tel:<?php echo htmlspecialchars($siteSettings['phone']); ?>"
                                    class="btn-primary"
                                >
                                    تماس تلفنی
                                </a>
                            <?php endif; ?>

                            <?php if (!empty($siteSettings['whatsapp'])): ?>
                                <a
                                    href="<?php echo htmlspecialchars($siteSettings['whatsapp']); ?>"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="btn-secondary"
                                >
                                    واتساپ
                                </a>
                            <?php endif; ?>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    </section>

    <section class="product-description-section">
        <div class="container">

            <div class="section-title">
                <span>معرفی محصول</span>
                <h2>توضیحات محصول</h2>
            </div>

            <div class="product-description">
                <?php if (!empty($product['description'])): ?>
                    <?php echo nl2br(htmlspecialchars($product['description'])); ?>
                <?php else: ?>
                    توضیحاتی برای این محصول ثبت نشده است.
                <?php endif; ?>
            </div>

        </div>
    </section>

    <?php if (count($relatedProducts) > 0): ?>
        <section class="related-products">
            <div class="container">

                <div class="section-title">
                    <span>پیشنهادهای بیشتر</span>
                    <h2>محصولات مشابه</h2>
                </div>

                <div class="related-products-grid">

                    <?php foreach ($relatedProducts as $related): ?>
                        <article class="related-product-card">

                            <a
                                href="product.php?id=<?php echo (int) $related['id']; ?>"
                                class="related-product-image"
                            >
                                <?php if (!empty($related['main_image'])): ?>
                                    <img
                                        src="uploads/products/<?php echo htmlspecialchars($related['main_image']); ?>"
                                        alt="<?php echo htmlspecialchars($related['title']); ?>"
                                    >
                                <?php else: ?>
                                    <span>بدون تصویر</span>
                                <?php endif; ?>
                            </a>

                            <div class="related-product-content">
                                <h3><?php echo htmlspecialchars($related['title']); ?></h3>

                                <?php if (!empty($related['dimensions'])): ?>
                                    <p>
                                        ابعاد: <?php echo htmlspecialchars($related['dimensions']); ?>
                                    </p>
                                <?php endif; ?>

                                <a
                                    href="product.php?id=<?php echo (int) $related['id']; ?>"
                                    class="product-btn"
                                >
                                    مشاهده جزئیات
                                </a>
                            </div>

                        </article>
                    <?php endforeach; ?>

                </div>

            </div>
        </section>
    <?php endif; ?>

</main>

<style>
.product-page{
    background:#f8fafc;
}

.product-top-gradient{
    margin-top:-120px;
    padding:185px 0 90px;
    color:#fff;
    text-align:center;
    background:
        radial-gradient(circle at 15% 20%, rgba(255,255,255,.18), transparent 32%),
        radial-gradient(circle at 85% 0%, rgba(96,165,250,.35), transparent 30%),
        linear-gradient(135deg, #2563eb 0%, #1d4ed8 48%, #0f172a 100%);
}

.product-top-content{
    max-width:760px;
    margin:0 auto;
}

.product-top-content span{
    display:inline-flex;
    padding:7px 15px;
    margin-bottom:18px;
    border:1px solid rgba(255,255,255,.24);
    border-radius:999px;
    background:rgba(255,255,255,.1);
    backdrop-filter:blur(12px);
    font-size:14px;
    font-weight:700;
}

.product-top-content h1{
    margin:0 0 15px;
    font-size:54px;
    line-height:1.4;
    font-weight:900;
}

.product-top-content p{
    margin:0;
    color:rgba(255,255,255,.82);
    font-size:18px;
}

.product-hero{
    padding:80px 0;
}

.product-layout{
    display:grid;
    grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);
    gap:55px;
    align-items:start;
}

.product-main-image{
    display:flex;
    align-items:center;
    justify-content:center;
    min-height:520px;
    padding:28px;
    background:#fff;
    border:1px solid #e8edf5;
    border-radius:28px;
    overflow:hidden;
    box-shadow:0 24px 65px rgba(15,23,42,.09);
}

.product-main-image img{
    width:100%;
    height:100%;
    max-height:520px;
    object-fit:contain;
    display:block;
}

.product-image-placeholder{
    color:#94a3b8;
    text-align:center;
}

.gallery-grid{
    display:grid;
    grid-template-columns:repeat(4, 1fr);
    gap:12px;
    margin-top:18px;
}

.gallery-item{
    padding:8px;
    background:#fff;
    border:2px solid transparent;
    border-radius:16px;
    overflow:hidden;
    cursor:pointer;
    transition:.25s ease;
}

.gallery-item:hover,
.gallery-item.active{
    border-color:#2563eb;
    transform:translateY(-2px);
}

.gallery-item img{
    width:100%;
    aspect-ratio:1/1;
    object-fit:contain;
    display:block;
}

.product-info{
    padding-top:10px;
}

.product-badge{
    display:inline-flex;
    padding:8px 16px;
    color:#2563eb;
    background:#eaf2ff;
    border-radius:999px;
    font-size:14px;
    font-weight:800;
}

.product-info h2{
    margin:20px 0;
    color:#0f172a;
    font-size:42px;
    line-height:1.5;
}

.product-meta{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    margin-bottom:24px;
    padding:16px 18px;
    background:#fff;
    border:1px solid #e8edf5;
    border-radius:16px;
}

.product-meta span{
    color:#64748b;
}

.product-meta strong{
    color:#0f172a;
}

.product-short-description{
    margin-bottom:30px;
    color:#475569;
    font-size:17px;
    line-height:2.1;
}

.contact-box{
    padding:28px;
    background:#fff;
    border:1px solid #e8edf5;
    border-radius:24px;
    box-shadow:0 18px 48px rgba(15,23,42,.07);
}

.contact-label{
    display:block;
    margin-bottom:8px;
    color:#2563eb;
    font-size:14px;
    font-weight:800;
}

.contact-box h3{
    margin:0 0 10px;
    color:#0f172a;
    font-size:23px;
}

.contact-box p{
    margin:0;
    color:#64748b;
    line-height:1.9;
}

.product-actions{
    display:flex;
    flex-wrap:wrap;
    gap:14px;
    margin-top:24px;
}

.btn-primary,
.btn-secondary{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    min-height:52px;
    padding:0 24px;
    border-radius:14px;
    text-decoration:none;
    font-weight:800;
    transition:.25s ease;
}

.btn-primary{
    color:#fff;
    background:#2563eb;
}

.btn-primary:hover{
    background:#1d4ed8;
    transform:translateY(-2px);
}

.btn-secondary{
    color:#0f172a;
    background:#eef2f7;
}

.btn-secondary:hover{
    background:#e2e8f0;
    transform:translateY(-2px);
}

.product-description-section,
.related-products{
    padding:80px 0;
}

.product-description-section{
    background:#fff;
}

.section-title{
    margin-bottom:30px;
}

.section-title span{
    display:block;
    margin-bottom:7px;
    color:#2563eb;
    font-weight:800;
}

.section-title h2{
    margin:0;
    color:#0f172a;
    font-size:34px;
}

.product-description{
    padding:34px;
    color:#475569;
    background:#f8fafc;
    border:1px solid #e8edf5;
    border-radius:24px;
    font-size:17px;
    line-height:2.2;
}

.related-products-grid{
    display:grid;
    grid-template-columns:repeat(3, 1fr);
    gap:24px;
}

.related-product-card{
    background:#fff;
    border:1px solid #e8edf5;
    border-radius:22px;
    overflow:hidden;
    box-shadow:0 14px 40px rgba(15,23,42,.06);
    transition:.25s ease;
}

.related-product-card:hover{
    transform:translateY(-5px);
    box-shadow:0 22px 55px rgba(15,23,42,.1);
}

.related-product-image{
    display:flex;
    align-items:center;
    justify-content:center;
    aspect-ratio:1/1;
    padding:20px;
    background:#f8fafc;
    text-decoration:none;
    color:#94a3b8;
}

.related-product-image img{
    width:100%;
    height:100%;
    object-fit:contain;
}

.related-product-content{
    padding:22px;
}

.related-product-content h3{
    margin:0 0 10px;
    color:#0f172a;
    font-size:20px;
}

.related-product-content p{
    margin:0 0 18px;
    color:#64748b;
}

.product-btn{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    min-height:46px;
    padding:0 18px;
    color:#fff;
    background:#2563eb;
    border-radius:12px;
    text-decoration:none;
    font-weight:800;
    transition:.25s ease;
}

.product-btn:hover{
    background:#1d4ed8;
}

@media (max-width: 900px){
    .product-top-gradient{
        padding:160px 0 75px;
    }

    .product-top-content h1{
        font-size:40px;
    }

    .product-layout{
        grid-template-columns:1fr;
    }

    .product-main-image{
        min-height:380px;
    }

    .related-products-grid{
        grid-template-columns:repeat(2, 1fr);
    }
}

@media (max-width: 600px){
    .product-top-content h1{
        font-size:32px;
    }

    .product-top-content p{
        font-size:15px;
    }

    .product-hero,
    .product-description-section,
    .related-products{
        padding:55px 0;
    }

    .product-main-image{
        min-height:300px;
        padding:18px;
        border-radius:20px;
    }

    .gallery-grid{
        grid-template-columns:repeat(3, 1fr);
    }

    .product-info h2{
        font-size:30px;
    }

    .product-meta{
        align-items:flex-start;
        flex-direction:column;
        gap:8px;
    }

    .product-actions{
        flex-direction:column;
    }

    .btn-primary,
    .btn-secondary{
        width:100%;
    }

    .related-products-grid{
        grid-template-columns:1fr;
    }
}
</style>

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
    const mainImage = document.getElementById('mainProductImage');
    const galleryItems = document.querySelectorAll('.gallery-item');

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

    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            if (!mainImage) return;

            const newImage = item.dataset.image;

            if (newImage) {
                mainImage.src = newImage;
            }

            galleryItems.forEach((galleryItem) => {
                galleryItem.classList.remove('active');
            });

            item.classList.add('active');
        });
    });
});
</script>

</body>
</html>