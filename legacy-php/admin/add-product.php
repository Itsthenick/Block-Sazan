<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$error = '';
$success = '';

$stmt = $pdo->query('SELECT * FROM categories ORDER BY name ASC');
$categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title']);
    $category_id = !empty($_POST['category_id']) ? (int) $_POST['category_id'] : null;
    $short_description = trim($_POST['short_description']);
    $description = trim($_POST['description']);
    $dimensions = trim($_POST['dimensions']);
    $is_active = isset($_POST['is_active']) ? 1 : 0;
    $is_featured = isset($_POST['is_featured']) ? 1 : 0;
    $sort_order = !empty($_POST['sort_order']) ? (int) $_POST['sort_order'] : 0;

    $main_image = null;

    if (!empty($_FILES['main_image']['name'])) {
        $allowed_extensions = ['jpg', 'jpeg', 'png', 'webp'];
        $file_name = $_FILES['main_image']['name'];
        $file_tmp = $_FILES['main_image']['tmp_name'];
        $file_extension = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));

        if (!in_array($file_extension, $allowed_extensions)) {
            $error = 'فرمت عکس باید jpg، jpeg، png یا webp باشد.';
        } else {
            $new_file_name = uniqid('product_', true) . '.' . $file_extension;
            $upload_path = '../uploads/products/' . $new_file_name;

            if (move_uploaded_file($file_tmp, $upload_path)) {
                $main_image = $new_file_name;
            } else {
                $error = 'آپلود عکس با مشکل مواجه شد.';
            }
        }
    }

    if ($error === '' && $title === '') {
        $error = 'نام محصول نمی‌تواند خالی باشد.';
    }

    if ($error === '') {
        $stmt = $pdo->prepare('INSERT INTO products (title, category_id, short_description, description, dimensions, is_active, is_featured, sort_order, main_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $title,
            $category_id,
            $short_description,
            $description,
            $dimensions,
            $is_active,
            $is_featured,
            $sort_order,
            $main_image
        ]);

        $pdo->exec("
UPDATE site_settings
SET last_updated = NOW()
WHERE id = 1
");

        header('Location: products.php');
        exit;
    }
}

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>افزودن محصول</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">
    <div class="dashboard-header">
        <div>
            <h2>افزودن محصول</h2>
            <p>اطلاعات محصول جدید را وارد کنید.</p>
        </div>

        <div class="header-actions">
            <a href="products.php" class="btn small-btn">بازگشت به محصولات</a>
            <a href="dashboard.php" class="btn small-btn">داشبورد</a>
        </div>
    </div>

    <div class="card form-card">
        <?php if ($error): ?>
            <p class="alert error"><?php echo $error; ?></p>
        <?php endif; ?>

        <?php if ($success): ?>
            <p class="alert success"><?php echo $success; ?></p>
        <?php endif; ?>

        <form method="POST" enctype="multipart/form-data">
            <div class="input-group">
                <input type="text" name="title" placeholder="نام محصول، مثلاً بلوک سیمانی ۲۰ سانتی" required>
            </div>

            <div class="input-group">
                <select name="category_id">
                    <option value="">انتخاب دسته‌بندی</option>
                    <?php foreach ($categories as $category): ?>
                        <option value="<?php echo $category['id']; ?>">
                            <?php echo htmlspecialchars($category['name']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="input-group">
                <label class="file-label">عکس اصلی محصول</label>
                <input type="file" name="main_image" accept="image/png, image/jpeg, image/webp">
            </div>

            <div class="input-group">
                <input type="text" name="dimensions" placeholder="ابعاد، مثلاً ۲۰ × ۲۰ × ۴۰">
            </div>

            <div class="input-group">
                <input type="text" name="short_description" placeholder="توضیح کوتاه محصول">
            </div>

            <div class="input-group">
                <textarea name="description" placeholder="توضیح کامل محصول"></textarea>
            </div>

            <div class="input-group">
                <input type="number" name="sort_order" placeholder="ترتیب نمایش، مثلاً 1">
            </div>

            <label class="checkbox-label">
                <input type="checkbox" name="is_active" checked>
                نمایش محصول در سایت
            </label>

            <label class="checkbox-label">
                <input type="checkbox" name="is_featured">
                نمایش در محصولات منتخب صفحه اصلی
            </label>

            <button type="submit" class="btn" style="margin-top:18px;">ذخیره محصول</button>
        </form>
    </div>
</div>

</body>
</html>