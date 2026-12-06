<?php
require_once '../includes/auth.php';
require_once '../includes/db.php';

if (isset($_GET['delete'])) {
    $id = (int)$_GET['delete'];

    $stmt = $pdo->prepare('SELECT image FROM homepage_sections WHERE id = ?');
    $stmt->execute([$id]);
    $item = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($item && !empty($item['image'])) {
        $path = '../uploads/homepage/' . $item['image'];
        if (file_exists($path)) unlink($path);
    }

    $stmt = $pdo->prepare('DELETE FROM homepage_sections WHERE id = ?');
    $stmt->execute([$id]);

    $pdo->exec("
    UPDATE site_settings
    SET last_updated = NOW()
    WHERE id = 1
    ");

    header('Location: homepage-sections.php');
    exit;
}

$stmt = $pdo->query('SELECT * FROM homepage_sections ORDER BY sort_order ASC, id DESC');
$sections = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مدیریت صفحه اصلی</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>مدیریت صفحه اصلی</h2>
            <p>بخش‌های معرفی صفحه اصلی را مدیریت کنید.</p>
        </div>

        <div class="header-actions">
            <a href="add-homepage-section.php" class="btn small-btn">افزودن بخش</a>
            <a href="dashboard.php" class="btn small-btn">داشبورد</a>
        </div>
    </div>

    <div class="card table-card">

        <?php if(count($sections) > 0): ?>

            <div class="product-grid">

                <?php foreach($sections as $section): ?>

                    <div class="product-admin-card">

                        <div class="product-admin-image">
                            <?php if(!empty($section['image'])): ?>
                                <img src="../uploads/homepage/<?php echo htmlspecialchars($section['image']); ?>" alt="">
                            <?php else: ?>
                                <span>بدون عکس</span>
                            <?php endif; ?>
                        </div>

                        <div class="product-admin-content">

                            <h3><?php echo htmlspecialchars($section['title']); ?></h3>

                            <p class="product-admin-meta">
                                <?php echo mb_strimwidth(strip_tags($section['description']),0,120,'...'); ?>
                            </p>

                            <div class="product-admin-footer">

                                <span class="status-badge <?php echo $section['is_active'] ? 'active' : 'inactive'; ?>">
                                    <?php echo $section['is_active'] ? 'فعال' : 'غیرفعال'; ?>
                                </span>

                                <span class="sort-badge">
                                    ترتیب: <?php echo (int)$section['sort_order']; ?>
                                </span>

                            </div>

                            <div class="product-admin-actions">
                                <a href="edit-homepage-section.php?id=<?php echo $section['id']; ?>" class="action-btn edit-btn">ویرایش</a>
                                <a href="homepage-sections.php?delete=<?php echo $section['id']; ?>" class="action-btn delete-btn" onclick="return confirm('این بخش حذف شود؟')">حذف</a>
                            </div>

                        </div>

                    </div>

                <?php endforeach; ?>

            </div>

        <?php else: ?>

            <p>هنوز بخشی برای صفحه اصلی ثبت نشده است.</p>

        <?php endif; ?>

    </div>

</div>

</body>
</html>