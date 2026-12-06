<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header('Location: products.php');
    exit;
}

$product_id = (int)$_GET['id'];

$stmt = $pdo->prepare('SELECT * FROM products WHERE id = ?');
$stmt->execute([$product_id]);
$product = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$product) {
    header('Location: products.php');
    exit;
}

if (isset($_GET['delete'])) {

    $image_id = (int)$_GET['delete'];

    $stmt = $pdo->prepare('SELECT * FROM product_images WHERE id = ?');
    $stmt->execute([$image_id]);
    $image = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($image) {

        $file = '../uploads/products/' . $image['image_name'];

        if (file_exists($file)) {
            unlink($file);
        }

        $delete = $pdo->prepare('DELETE FROM product_images WHERE id = ?');
        $delete->execute([$image_id]);
    }

    header("Location: product-images.php?id=$product_id");
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    if (!empty($_FILES['image']['name'])) {

        $allowed = ['jpg', 'jpeg', 'png', 'webp'];

        $extension = strtolower(
            pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION)
        );

        if (!in_array($extension, $allowed)) {

            $error = 'فرمت تصویر مجاز نیست.';

        } else {

            $newName = uniqid('gallery_', true) . '.' . $extension;

            $uploadPath = '../uploads/products/' . $newName;

            if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadPath)) {

                $insert = $pdo->prepare(
                    'INSERT INTO product_images (product_id, image_name)
                     VALUES (?, ?)'
                );

                $insert->execute([
                    $product_id,
                    $newName
                ]);

                header("Location: product-images.php?id=$product_id");
                exit;

            } else {
                $error = 'آپلود تصویر انجام نشد.';
            }
        }
    }
}

$stmt = $pdo->prepare(
    'SELECT * FROM product_images
     WHERE product_id = ?
     ORDER BY id DESC'
);

$stmt->execute([$product_id]);

$images = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>گالری تصاویر</title>
<link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>گالری تصاویر</h2>
            <p><?php echo htmlspecialchars($product['title']); ?></p>
        </div>

        <div class="header-actions">
            <a href="products.php" class="btn small-btn">بازگشت</a>
        </div>
    </div>

    <div class="card form-card">

        <?php if ($error): ?>
            <p class="alert error"><?php echo $error; ?></p>
        <?php endif; ?>

        <form method="POST" enctype="multipart/form-data">

            <div class="input-group">
                <input type="file" name="image" required>
            </div>

            <button type="submit" class="btn">
                آپلود تصویر
            </button>

        </form>

    </div>

    <div class="card table-card">

        <h3>تصاویر محصول</h3>

        <?php if (count($images) > 0): ?>

            <div class="product-grid">

                <?php foreach ($images as $image): ?>

                    <div class="product-admin-card">

                        <div class="product-admin-image">
                            <img
                                src="../uploads/products/<?php echo htmlspecialchars($image['image_name']); ?>"
                                alt=""
                            >
                        </div>

                        <div class="product-admin-content">

                            <div class="product-admin-actions">

                                <a
                                    href="product-images.php?id=<?php echo $product_id; ?>&delete=<?php echo $image['id']; ?>"
                                    class="action-btn delete-btn"
                                    onclick="return confirm('این تصویر حذف شود؟')"
                                >
                                    حذف تصویر
                                </a>

                            </div>

                        </div>

                    </div>

                <?php endforeach; ?>

            </div>

        <?php else: ?>

            <p>هنوز تصویری برای این محصول ثبت نشده است.</p>

        <?php endif; ?>

    </div>

</div>

</body>
</html>