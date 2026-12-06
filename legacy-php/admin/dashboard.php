<?php

require_once '../includes/auth.php';

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>داشبورد مدیریت</title>

    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>پنل مدیریت</h2>
            <p>خوش آمدید <?php echo $_SESSION['admin_username']; ?></p>
        </div>

        <a href="logout.php" class="btn" style="width:auto;padding:12px 20px;text-decoration:none;">
            خروج
        </a>
    </div>

    <div class="cards">

        <a href="products.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>محصولات</h3>
            <p>مدیریت محصولات سایت</p>
        </a>

        <a href="categories.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>دسته بندی ها</h3>
            <p>مدیریت دسته بندی محصولات</p>
        </a>


        <a href="site-settings.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>تنظیمات سایت</h3>
            <p>مدیریت اطلاعات کلی سایت</p>
        </a>

        <a href="admins.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>مدیریت مدیران</h3>
            <p>افزودن و حذف مدیران پنل</p>
        </a>


        <a href="homepage-sections.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>مدیریت صفحه اصلی</h3>
            <p>مدیریت بخش‌های تصویری و متنی صفحه اصلی</p>
        </a>
        <a href="about-settings.php" class="card" style="text-decoration:none;color:inherit;">
            <h3>مدیریت درباره ما</h3>
            <p>ویرایش محتوای صفحه درباره ما</p>
        </a>

    </div>

</div>

</body>
</html>