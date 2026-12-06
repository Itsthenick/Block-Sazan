<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $title = trim($_POST['title']);
    $description = trim($_POST['description']);
    $sort_order = !empty($_POST['sort_order']) ? (int)$_POST['sort_order'] : 0;
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    $image = null;

    if (!empty($_FILES['image']['name'])) {

        $allowed = ['jpg','jpeg','png','webp'];
        $extension = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));

        if (!in_array($extension, $allowed)) {
            $error = 'فرمت تصویر مجاز نیست.';
        } else {

            if (!is_dir('../uploads/homepage')) {
                mkdir('../uploads/homepage', 0777, true);
            }

            $image = uniqid('homepage_', true) . '.' . $extension;
            $uploadPath = '../uploads/homepage/' . $image;

            if (!move_uploaded_file($_FILES['image']['tmp_name'], $uploadPath)) {
                $error = 'آپلود تصویر انجام نشد.';
            }
        }
    }

    if ($title === '') {
        $error = 'عنوان نمی‌تواند خالی باشد.';
    }

    if ($error === '') {

        $stmt = $pdo->prepare('
            INSERT INTO homepage_sections
            (title, description, image, sort_order, is_active)
            VALUES (?, ?, ?, ?, ?)
        ');

        $stmt->execute([
            $title,
            $description,
            $image,
            $sort_order,
            $is_active
        ]);

        $pdo->exec("
UPDATE site_settings
SET last_updated = NOW()
WHERE id = 1
");

        header('Location: homepage-sections.php');
        exit;
    }
}
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>افزودن بخش صفحه اصلی</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>افزودن بخش جدید</h2>
            <p>بخش جدید برای صفحه اصلی ایجاد کنید.</p>
        </div>

        <div class="header-actions">
            <a href="homepage-sections.php" class="btn small-btn">بازگشت</a>
        </div>
    </div>

    <div class="card form-card">

        <?php if($error): ?>
            <p class="alert error"><?php echo $error; ?></p>
        <?php endif; ?>

        <form method="POST" enctype="multipart/form-data">

            <div class="input-group">
                <input type="text" name="title" placeholder="عنوان بخش" required>
            </div>

            <div class="input-group">
                <textarea name="description" placeholder="توضیحات بخش"></textarea>
            </div>

            <div class="input-group">
                <input type="file" name="image">
            </div>

            <div class="input-group">
                <input type="number" name="sort_order" placeholder="ترتیب نمایش">
            </div>

            <label class="checkbox-label">
                <input type="checkbox" name="is_active" checked>
                نمایش در سایت
            </label>

            <button type="submit" class="btn" style="margin-top:20px;">
                ذخیره بخش
            </button>

        </form>

    </div>

</div>

</body>
</html>