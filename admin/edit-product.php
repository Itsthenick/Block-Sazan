<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header('Location: products.php');
    exit;
}

$id = (int)$_GET['id'];

$stmt = $pdo->prepare('SELECT * FROM products WHERE id = ?');
$stmt->execute([$id]);
$product = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$product) {
    header('Location: products.php');
    exit;
}

$categoryStmt = $pdo->query('SELECT * FROM categories ORDER BY name ASC');
$categories = $categoryStmt->fetchAll(PDO::FETCH_ASSOC);

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $title = trim($_POST['title']);
    $category_id = !empty($_POST['category_id']) ? (int)$_POST['category_id'] : null;
    $dimensions = trim($_POST['dimensions']);
    $short_description = trim($_POST['short_description']);
    $description = trim($_POST['description']);
    $sort_order = !empty($_POST['sort_order']) ? (int)$_POST['sort_order'] : 0;
    $is_active = isset($_POST['is_active']) ? 1 : 0;
    $is_featured = isset($_POST['is_featured']) ? 1 : 0;

    $main_image = $product['main_image'];

    if (!empty($_FILES['main_image']['name'])) {

        $allowed = ['jpg', 'jpeg', 'png', 'webp'];
        $extension = strtolower(pathinfo($_FILES['main_image']['name'], PATHINFO_EXTENSION));

        if (!in_array($extension, $allowed)) {
            $error = 'فرمت تصویر مجاز نیست.';
        } else {

            $newImageName = uniqid('product_', true) . '.' . $extension;
            $uploadPath = '../uploads/products/' . $newImageName;

            if (move_uploaded_file($_FILES['main_image']['tmp_name'], $uploadPath)) {

                if (!empty($product['main_image'])) {
                    $oldImage = '../uploads/products/' . $product['main_image'];

                    if (file_exists($oldImage)) {
                        unlink($oldImage);
                    }
                }

                $main_image = $newImageName;
            } else {
                $error = 'آپلود تصویر انجام نشد.';
            }
        }
    }

    if ($title === '') {
        $error = 'نام محصول الزامی است.';
    }

    if ($error === '') {

        $update = $pdo->prepare(
            'UPDATE products SET
            title = ?,
            category_id = ?,
            short_description = ?,
            description = ?,
            dimensions = ?,
            is_active = ?,
            is_featured = ?,
            sort_order = ?,
            main_image = ?
            WHERE id = ?'
        );

        $update->execute([
            $title,
            $category_id,
            $short_description,
            $description,
            $dimensions,
            $is_active,
            $is_featured,
            $sort_order,
            $main_image,
            $id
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
    <title>ویرایش محصول</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>ویرایش محصول</h2>
            <p>اطلاعات محصول را ویرایش کنید.</p>
        </div>

        <div class="header-actions">
            <a href="products.php" class="btn small-btn">بازگشت</a>
        </div>
    </div>

    <div class="card form-card">

        <?php if (!empty($error)): ?>
            <p class="alert error"><?php echo $error; ?></p>
        <?php endif; ?>

        <form method="POST" enctype="multipart/form-data">

            <div class="input-group">
                <input type="text" name="title" value="<?php echo htmlspecialchars($product['title']); ?>" required>
            </div>

            <div class="input-group">
                <select name="category_id">
                    <option value="">انتخاب دسته‌بندی</option>

                    <?php foreach ($categories as $category): ?>
                        <option value="<?php echo $category['id']; ?>" <?php echo ($product['category_id'] == $category['id']) ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($category['name']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <?php if (!empty($product['main_image'])): ?>
                <div style="margin-bottom:20px;">
                    <img src="../uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>" style="width:200px;border-radius:12px;">
                </div>
            <?php endif; ?>

            <div class="input-group">
                <input type="file" name="main_image">
            </div>

            <div class="input-group">
                <input type="text" name="dimensions" value="<?php echo htmlspecialchars($product['dimensions']); ?>" placeholder="ابعاد">
            </div>

            <div class="input-group">
                <input type="text" name="short_description" value="<?php echo htmlspecialchars($product['short_description']); ?>" placeholder="توضیح کوتاه">
            </div>

            <div class="input-group">
                <textarea name="description" placeholder="توضیح کامل محصول"><?php echo htmlspecialchars($product['description']); ?></textarea>
            </div>

            <div class="input-group">
                <input type="number" name="sort_order" value="<?php echo (int)$product['sort_order']; ?>">
            </div>

            <label class="checkbox-label">
                <input type="checkbox" name="is_active" <?php echo $product['is_active'] ? 'checked' : ''; ?>>
                نمایش محصول در سایت
            </label>

            <label class="checkbox-label">
                <input type="checkbox" name="is_featured" <?php echo !empty($product['is_featured']) ? 'checked' : ''; ?>>
                نمایش در محصولات منتخب صفحه اصلی
            </label>

            <button type="submit" class="btn" style="margin-top:20px;">ذخیره تغییرات</button>

        </form>

    </div>

</div>

</body>
</html>