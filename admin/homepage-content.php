<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$stmt = $pdo->query("SELECT * FROM homepage_content LIMIT 1");
$data = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$data) {
    die('رکوردی یافت نشد');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $title = trim($_POST['title']);
    $content = trim($_POST['content']);

    $update = $pdo->prepare("
        UPDATE homepage_content
        SET title = ?, content = ?
        WHERE id = ?
    ");

    $update->execute([
        $title,
        $content,
        $data['id']
    ]);

    header("Location: homepage-content.php?success=1");
    exit;
}
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>معرفی محصولات</title>
<link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>

<div class="container">

    <div class="dashboard-header">
        <div>
            <h2>معرفی محصولات</h2>
            <p>متن نمایش داده شده در صفحه اصلی</p>
        </div>
    </div>

    <div class="card">

        <form method="POST">

            <div class="input-group">
                <input
                    type="text"
                    name="title"
                    value="<?php echo htmlspecialchars($data['title']); ?>"
                    required
                >
            </div>

            <div class="input-group">
                <textarea
                    name="content"
                    required
                ><?php echo htmlspecialchars($data['content']); ?></textarea>
            </div>

            <button type="submit" class="btn">
                ذخیره تغییرات
            </button>

        </form>

    </div>

</div>

</body>
</html>