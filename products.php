<?php

require_once 'includes/db.php';

/*
|--------------------------------------------------------------------------
| تنظیمات سایت
|--------------------------------------------------------------------------
*/

$settingsStmt = $pdo->query("
    SELECT *
    FROM site_settings
    LIMIT 1
");

$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);

/*
|--------------------------------------------------------------------------
| دریافت دسته‌بندی‌ها
|--------------------------------------------------------------------------
*/

$categoriesStmt = $pdo->query("
    SELECT id, name
    FROM categories
    ORDER BY name ASC
");

$categories = $categoriesStmt->fetchAll(PDO::FETCH_ASSOC);

/*
|--------------------------------------------------------------------------
| دریافت مقادیر جستجو و فیلتر
|--------------------------------------------------------------------------
*/

$search = trim($_GET['search'] ?? '');

$categoryId = 0;

if (
    isset($_GET['category']) &&
    ctype_digit($_GET['category'])
) {
    $categoryId = (int) $_GET['category'];
}

/*
|--------------------------------------------------------------------------
| ساخت کوئری محصولات
|--------------------------------------------------------------------------
*/

$sql = "
    SELECT
        products.*,
        categories.name AS category_name
    FROM products
    LEFT JOIN categories
        ON categories.id = products.category_id
    WHERE products.is_active = 1
";

$params = [];

/*
|--------------------------------------------------------------------------
| جستجو
|--------------------------------------------------------------------------
*/

if ($search !== '') {

    $sql .= "
        AND (
            products.title LIKE :search
            OR products.short_description LIKE :search
            OR products.description LIKE :search
            OR products.dimensions LIKE :search
            OR categories.name LIKE :search
        )
    ";

    $params['search'] = '%' . $search . '%';
}

/*
|--------------------------------------------------------------------------
| فیلتر دسته‌بندی
|--------------------------------------------------------------------------
*/

if ($categoryId > 0) {

    $sql .= "
        AND products.category_id = :category_id
    ";

    $params['category_id'] = $categoryId;
}

/*
|--------------------------------------------------------------------------
| مرتب‌سازی محصولات
|--------------------------------------------------------------------------
*/

$sql .= "
    ORDER BY
        products.sort_order ASC,
        products.id DESC
";

$productsStmt = $pdo->prepare($sql);
$productsStmt->execute($params);

$products = $productsStmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>محصولات | بلوک سازان</title>

    <link
        rel="stylesheet"
        href="assets/css/style.css"
    >
    <link rel="icon" type="image/png" href="assets/images/favicon.png">

</head>

<body>

<header class="navbar">

    <div class="container">

        <a href="index.php" class="site-logo">

            <?php if (!empty($siteSettings['logo'])): ?>

                <img
                    src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>"
                    alt="لوگوی بلوک سازان"
                >

            <?php else: ?>

                <span class="site-logo-text">
                    بلوک سازان
                </span>

            <?php endif; ?>

        </a>

        <nav>

            <a href="index.php">
                خانه
            </a>

            <a href="products.php">
                محصولات
            </a>

            <a href="about.php">
                درباره ما
            </a>

            <a href="contact.php">
                تماس با ما
            </a>

        </nav>

        <a
            href="admin/login.php"
            class="admin-login-btn"
        >
            ورود مدیر
        </a>

    </div>

</header>
<main class="products-page">

    <section class="products-hero">

        <div class="container">

            <h1>
                محصولات بلوک سازان
            </h1>

            <p>
                مشاهده و مقایسه انواع بلوک های ساختمانی تولیدی کارخانه
            </p>

        </div>

    </section>

    <section class="products-section">

        <div class="container">

            <form
                method="GET"
                class="products-filter"
            >

                <input
                    type="text"
                    name="search"
                    placeholder="جستجو در محصولات..."
                    value="<?php echo htmlspecialchars($search); ?>"
                >

                <select name="category">

                    <option value="0">
                        همه دسته بندی ها
                    </option>

                    <?php foreach($categories as $category): ?>

                        <option
                            value="<?php echo $category['id']; ?>"
                            <?php echo $categoryId == $category['id'] ? 'selected' : ''; ?>
                        >
                            <?php echo htmlspecialchars($category['name']); ?>
                        </option>

                    <?php endforeach; ?>

                </select>

                <button type="submit">
                    جستجو
                </button>

            </form>

            <div class="products-count">

                <?php echo count($products); ?>

                محصول یافت شد

            </div>

            <div class="products-grid">

                <?php if(count($products) > 0): ?>

                    <?php foreach($products as $product): ?>

                        <div class="product-card reveal">

                            <?php if(!empty($product['main_image'])): ?>

                                <div class="product-image">

                                    <img
                                        src="uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>"
                                        alt="<?php echo htmlspecialchars($product['title']); ?>"
                                    >

                                </div>

                            <?php endif; ?>

                            <?php if(!empty($product['category_name'])): ?>

                                <span class="product-category">

                                    <?php echo htmlspecialchars($product['category_name']); ?>

                                </span>

                            <?php endif; ?>

                            <h3>

                                <?php echo htmlspecialchars($product['title']); ?>

                            </h3>

                            <?php if(!empty($product['short_description'])): ?>

                                <p>

                                    <?php echo htmlspecialchars($product['short_description']); ?>

                                </p>

                            <?php endif; ?>

                            <?php if(!empty($product['dimensions'])): ?>

                                <div class="product-dimensions">

                                    ابعاد:

                                    <?php echo htmlspecialchars($product['dimensions']); ?>

                                </div>

                            <?php endif; ?>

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

                        محصولی یافت نشد.

                    </div>

                <?php endif; ?>

            </div>

        </div>

    </section>

</main>

<style>

.products-hero{
    background: linear-gradient(
        135deg,
        #2563eb,
        #1d4ed8
    );

    color:white;

    text-align:center;

    padding:220px 0 100px;

    margin-top:-200px;
}

.products-hero h1{

    font-size:60px;
    font-weight:800;
    margin-bottom:15px;
}

.products-hero p{

    font-size:20px;
    color:rgba(255,255,255,.85);
}

.products-section{

    padding:80px 0;
}

.products-filter{

    display:grid;

    grid-template-columns:
    1fr
    260px
    140px;

    gap:15px;

    margin-bottom:35px;
}

.products-filter input,
.products-filter select{

    height:55px;

    border:1px solid #dbe3ee;

    border-radius:14px;

    padding:0 15px;

    font-family:inherit;
}

.products-filter button{

    background:#2563eb;

    color:white;

    border:none;

    border-radius:14px;

    cursor:pointer;

    font-weight:700;
}

.products-count{

    color:#64748b;

    margin-bottom:25px;
}

.product-image{

    width:100%;

    aspect-ratio:1/1;

    background:#f8fafc;

    overflow:hidden;
}

.product-image img{

    width:100%;
    height:100%;

    object-fit:contain;

    padding:15px;
}

.product-category{

    display:inline-block;

    margin:20px 25px 0;

    background:#eff6ff;

    color:#2563eb;

    padding:6px 12px;

    border-radius:999px;

    font-size:13px;

    font-weight:700;
}

.product-dimensions{

    padding:10px 25px 0;

    color:#475569;

    font-size:14px;
}

.empty-products{

    grid-column:1/-1;

    text-align:center;

    background:white;

    padding:50px;

    border-radius:24px;

    box-shadow:0 10px 25px rgba(15,23,42,.06);
}

@media(max-width:768px){

    .products-hero h1{

        font-size:40px;
    }

    .products-filter{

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

</body>
</html>