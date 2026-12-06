<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$category_filter = isset($_GET['category_id']) ? (int) $_GET['category_id'] : 0;
$status_filter = isset($_GET['status']) ? $_GET['status'] : '';

$category_stmt = $pdo->query('SELECT * FROM categories ORDER BY name ASC');
$categories = $category_stmt->fetchAll(PDO::FETCH_ASSOC);

if (isset($_GET['delete'])) {
    $id = (int) $_GET['delete'];

    $image_stmt = $pdo->prepare('SELECT main_image FROM products WHERE id = ?');
    $image_stmt->execute([$id]);
    $product_image = $image_stmt->fetch(PDO::FETCH_ASSOC);

    if ($product_image && !empty($product_image['main_image'])) {
        $image_path = '../uploads/products/' . $product_image['main_image'];
        if (file_exists($image_path)) {
            unlink($image_path);
        }
    }

    $stmt = $pdo->prepare('DELETE FROM products WHERE id = ?');
    $stmt->execute([$id]);

    $pdo->exec("
    UPDATE site_settings
    SET last_updated = NOW()
    WHERE id = 1
    ");

    header('Location: products.php');
    exit;
}

$query = "
    SELECT products.*, categories.name AS category_name
    FROM products
    LEFT JOIN categories ON products.category_id = categories.id
    WHERE 1 = 1
";

$params = [];

if ($search !== '') {
    $query .= " AND (products.title LIKE ? OR products.short_description LIKE ? OR products.dimensions LIKE ? OR categories.name LIKE ?)";
    $search_term = '%' . $search . '%';
    $params[] = $search_term;
    $params[] = $search_term;
    $params[] = $search_term;
    $params[] = $search_term;
}

if ($category_filter > 0) {
    $query .= " AND products.category_id = ?";
    $params[] = $category_filter;
}

if ($status_filter === 'active') {
    $query .= " AND products.is_active = 1";
} elseif ($status_filter === 'inactive') {
    $query .= " AND products.is_active = 0";
}

$query .= " ORDER BY products.sort_order ASC, products.id DESC";

$stmt = $pdo->prepare($query);
$stmt->execute($params);
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مدیریت محصولات</title>
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>مدیریت محصولات</h2>
            <p>محصولات سایت را از این بخش مدیریت کنید.</p>
        </div>

        <div class="header-actions">
            <a href="add-product.php" class="btn small-btn">افزودن محصول</a>
            <a href="dashboard.php" class="btn small-btn">داشبورد</a>
        </div>
    </div>

    <div class="card filter-card">
        <form method="GET" class="admin-filter-form">
            <div class="input-group">
                <input type="text" name="search" placeholder="جستجوی محصول، دسته‌بندی یا ابعاد..." value="<?php echo htmlspecialchars($search); ?>">
            </div>

            <div class="input-group">
                <select name="category_id">
                    <option value="0">همه دسته‌بندی‌ها</option>
                    <?php foreach ($categories as $category): ?>
                        <option value="<?php echo $category['id']; ?>" <?php echo $category_filter === (int) $category['id'] ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($category['name']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="input-group">
                <select name="status">
                    <option value="" <?php echo $status_filter === '' ? 'selected' : ''; ?>>همه وضعیت‌ها</option>
                    <option value="active" <?php echo $status_filter === 'active' ? 'selected' : ''; ?>>فقط فعال‌ها</option>
                    <option value="inactive" <?php echo $status_filter === 'inactive' ? 'selected' : ''; ?>>فقط غیرفعال‌ها</option>
                </select>
            </div>

            <button type="submit" class="btn filter-btn">جستجو</button>
            <a href="products.php" class="clear-filter-btn">حذف فیلتر</a>
        </form>
    </div>

    <div class="card table-card">
        <h3>لیست محصولات</h3>

        <?php if (count($products) > 0): ?>
            <div class="product-grid">
                <?php foreach ($products as $product): ?>
                    <div class="product-admin-card">
                        <div class="product-admin-image">
                            <?php if (!empty($product['main_image'])): ?>
                                <img src="../uploads/products/<?php echo htmlspecialchars($product['main_image']); ?>" alt="<?php echo htmlspecialchars($product['title']); ?>">
                            <?php else: ?>
                                <span>بدون عکس</span>
                            <?php endif; ?>
                        </div>

                        <div class="product-admin-content">
                            <h3><?php echo htmlspecialchars($product['title']); ?></h3>

                            <p class="product-admin-meta">
                                <?php echo $product['category_name'] ? htmlspecialchars($product['category_name']) : 'بدون دسته‌بندی'; ?>
                            </p>

                            <?php if (!empty($product['dimensions'])): ?>
                                <p class="product-admin-dimensions">ابعاد: <?php echo htmlspecialchars($product['dimensions']); ?></p>
                            <?php endif; ?>

                            <div class="product-admin-footer">
                                <span class="status-badge <?php echo $product['is_active'] ? 'active' : 'inactive'; ?>">
                                    <?php echo $product['is_active'] ? 'فعال' : 'غیرفعال'; ?>
                                </span>

                                <?php if (!empty($product['is_featured'])): ?>
                                    <span class="featured-badge">⭐ محصول منتخب</span>
                                <?php endif; ?>

                                <span class="sort-badge">ترتیب: <?php echo $product['sort_order']; ?></span>
                            </div>

                            <div class="product-admin-actions">
                                <a href="edit-product.php?id=<?php echo $product['id']; ?>" class="action-btn edit-btn">ویرایش</a>
                                <a href="product-images.php?id=<?php echo $product['id']; ?>" class="action-btn">گالری تصاویر</a>
                                <a href="products.php?delete=<?php echo $product['id']; ?>" class="action-btn delete-btn" onclick="return confirm('این محصول حذف شود؟')">حذف</a>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php else: ?>
            <p>محصولی با این مشخصات پیدا نشد.</p>
        <?php endif; ?>
    </div>

</div>

</body>
</html>