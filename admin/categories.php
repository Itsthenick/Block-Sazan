<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name']);

    if ($name === '') {
        $error = 'نام دسته‌بندی نمی‌تواند خالی باشد.';
    } else {
        $stmt = $pdo->prepare('INSERT INTO categories (name) VALUES (?)');
        $stmt->execute([$name]);
        $success = 'دسته‌بندی با موفقیت اضافه شد.';
    }
}

if (isset($_GET['delete'])) {
    $id = (int) $_GET['delete'];
    $stmt = $pdo->prepare('DELETE FROM categories WHERE id = ?');
    $stmt->execute([$id]);
    header('Location: categories.php');
    exit;
}

$stmt = $pdo->query('SELECT * FROM categories ORDER BY id DESC');
$categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مدیریت دسته‌بندی‌ها</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">
    <div class="dashboard-header">
        <div>
            <h2>مدیریت دسته‌بندی‌ها</h2>
            <p>دسته‌بندی محصولات بلوک را از این بخش مدیریت کنید.</p>
        </div>

        <a href="dashboard.php" class="btn small-btn">بازگشت به داشبورد</a>
    </div>

    <div class="card form-card">
        <h3>افزودن دسته‌بندی جدید</h3>

        <?php if ($error): ?>
            <p class="alert error"><?php echo $error; ?></p>
        <?php endif; ?>

        <?php if ($success): ?>
            <p class="alert success"><?php echo $success; ?></p>
        <?php endif; ?>

        <form method="POST">
            <div class="input-group">
                <input type="text" name="name" placeholder="مثلاً بلوک سیمانی" required>
            </div>

            <button type="submit" class="btn">افزودن دسته‌بندی</button>
        </form>
    </div>

    <div class="card table-card">
        <h3>لیست دسته‌بندی‌ها</h3>

        <?php if (count($categories) > 0): ?>
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>شناسه</th>
                        <th>نام دسته‌بندی</th>
                        <th>عملیات</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($categories as $category): ?>
                        <tr>
                            <td><?php echo $category['id']; ?></td>
                            <td><?php echo htmlspecialchars($category['name']); ?></td>
                            <td>
                                <a class="danger-link" href="categories.php?delete=<?php echo $category['id']; ?>" onclick="return confirm('این دسته‌بندی حذف شود؟')">حذف</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php else: ?>
            <p>هنوز دسته‌بندی‌ای ثبت نشده است.</p>
        <?php endif; ?>
    </div>
</div>

</body>
</html>
