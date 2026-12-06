<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header('Location: homepage-sections.php');
    exit;
}

$id = (int)$_GET['id'];

$stmt = $pdo->prepare('SELECT * FROM homepage_sections WHERE id = ?');
$stmt->execute([$id]);
$section = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$section) {
    header('Location: homepage-sections.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $title = trim($_POST['title']);
    $description = trim($_POST['description']);
    $sort_order = !empty($_POST['sort_order']) ? (int)$_POST['sort_order'] : 0;
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    $image = $section['image'];

    if (!empty($_FILES['image']['name'])) {

        $allowed = ['jpg','jpeg','png','webp'];
        $extension = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));

        if (!in_array($extension, $allowed)) {
            $error = 'فرمت تصویر مجاز نیست.';
        } else {

            $newImage = uniqid('homepage_', true) . '.' . $extension;
            $uploadPath = '../uploads/homepage/' . $newImage;

            if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadPath)) {

                if (!empty($section['image'])) {
                    $oldImage = '../uploads/homepage/' . $section['image'];
                    if (file_exists($oldImage)) {
                        unlink($oldImage);
                    }
                }

                $image = $newImage;

            } else {
                $error = 'آپلود تصویر انجام نشد.';
            }
        }
    }

    if ($title === '') {
        $error = 'عنوان نمی‌تواند خالی باشد.';
    }

    if ($error === '') {

        $update = $pdo->prepare('
            UPDATE homepage_sections
            SET title = ?, description = ?, image = ?, sort_order = ?, is_active = ?
            WHERE id = ?
        ');

        $update->execute([
            $title,
            $description,
            $image,
            $sort_order,
            $is_active,
            $id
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
    <title>ویرایش بخش صفحه اصلی</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>ویرایش بخش</h2>
            <p>اطلاعات این بخش را ویرایش کنید.</p>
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
                <input type="text" name="title" value="<?php echo htmlspecialchars($section['title']); ?>" required>
            </div>

            <?php if(!empty($section['image'])): ?>
                <div style="margin-bottom:20px;">
                    <img src="../uploads/homepage/<?php echo htmlspecialchars($section['image']); ?>" style="width:220px;border-radius:12px;">
                </div>
            <?php endif; ?>

            <div class="input-group">
                <input type="file" name="image">
            </div>

            <div class="input-group">
                <textarea name="description"><?php echo htmlspecialchars($section['description']); ?></textarea>
            </div>

            <div class="input-group">
                <input type="number" name="sort_order" value="<?php echo (int)$section['sort_order']; ?>">
            </div>

            <label class="checkbox-label">
                <input type="checkbox" name="is_active" <?php echo $section['is_active'] ? 'checked' : ''; ?>>
                نمایش در سایت
            </label>

            <button type="submit" class="btn" style="margin-top:20px;">
                ذخیره تغییرات
            </button>

        </form>

    </div>

</div>

</body>
</html>