<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$message = '';
$error = '';

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

/*
|--------------------------------------------------------------------------
| دریافت تنظیمات فعلی
|--------------------------------------------------------------------------
*/

$settingsStmt = $pdo->query("
    SELECT *
    FROM site_settings
    LIMIT 1
");

$settings = $settingsStmt->fetch(PDO::FETCH_ASSOC);

if (!$settings) {
    die('تنظیمات سایت پیدا نشد.');
}

/*
|--------------------------------------------------------------------------
| ذخیره تنظیمات
|--------------------------------------------------------------------------
*/

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    if (
        empty($_POST['csrf_token']) ||
        !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])
    ) {
        $error = 'درخواست نامعتبر است.';
    } else {

        $aboutHeroTitle = trim($_POST['about_hero_title'] ?? '');
        $aboutHeroSubtitle = trim($_POST['about_hero_subtitle'] ?? '');

        $aboutTitle = trim($_POST['about_title'] ?? '');
        $aboutText = trim($_POST['about_text'] ?? '');

        $feature1Title = trim($_POST['about_feature_1_title'] ?? '');
        $feature1Text = trim($_POST['about_feature_1_text'] ?? '');

        $feature2Title = trim($_POST['about_feature_2_title'] ?? '');
        $feature2Text = trim($_POST['about_feature_2_text'] ?? '');

        $feature3Title = trim($_POST['about_feature_3_title'] ?? '');
        $feature3Text = trim($_POST['about_feature_3_text'] ?? '');

        $feature4Title = trim($_POST['about_feature_4_title'] ?? '');
        $feature4Text = trim($_POST['about_feature_4_text'] ?? '');

        $aboutCtaTitle = trim($_POST['about_cta_title'] ?? '');
        $aboutCtaText = trim($_POST['about_cta_text'] ?? '');

        $aboutImage = $settings['about_image'] ?? null;

        /*
        |--------------------------------------------------------------------------
        | حذف تصویر فعلی
        |--------------------------------------------------------------------------
        */

        if (!empty($_POST['remove_about_image']) && !empty($aboutImage)) {

            $oldImagePath = '../uploads/about/' . $aboutImage;

            if (is_file($oldImagePath)) {
                unlink($oldImagePath);
            }

            $aboutImage = null;
        }

        /*
        |--------------------------------------------------------------------------
        | آپلود تصویر جدید
        |--------------------------------------------------------------------------
        */

        if (
            isset($_FILES['about_image']) &&
            $_FILES['about_image']['error'] !== UPLOAD_ERR_NO_FILE
        ) {

            if ($_FILES['about_image']['error'] !== UPLOAD_ERR_OK) {
                $error = 'آپلود تصویر با خطا مواجه شد.';
            } else {

                $allowedMimeTypes = [
                    'image/jpeg' => 'jpg',
                    'image/png' => 'png',
                    'image/webp' => 'webp'
                ];

                $fileTmpPath = $_FILES['about_image']['tmp_name'];
                $fileSize = (int) $_FILES['about_image']['size'];

                $fileInfo = new finfo(FILEINFO_MIME_TYPE);
                $mimeType = $fileInfo->file($fileTmpPath);

                if (!isset($allowedMimeTypes[$mimeType])) {
                    $error = 'فرمت تصویر باید JPG، PNG یا WEBP باشد.';
                } elseif ($fileSize > 5 * 1024 * 1024) {
                    $error = 'حجم تصویر نباید بیشتر از ۵ مگابایت باشد.';
                } else {

                    $uploadDirectory = '../uploads/about/';

                    if (!is_dir($uploadDirectory)) {
                        mkdir($uploadDirectory, 0755, true);
                    }

                    $extension = $allowedMimeTypes[$mimeType];

                    $newFileName =
                        'about-' .
                        time() .
                        '-' .
                        bin2hex(random_bytes(4)) .
                        '.' .
                        $extension;

                    $destination = $uploadDirectory . $newFileName;

                    if (move_uploaded_file($fileTmpPath, $destination)) {

                        if (!empty($aboutImage)) {

                            $oldImagePath =
                                $uploadDirectory .
                                $aboutImage;

                            if (is_file($oldImagePath)) {
                                unlink($oldImagePath);
                            }
                        }

                        $aboutImage = $newFileName;

                    } else {
                        $error = 'ذخیره تصویر انجام نشد.';
                    }
                }
            }
        }

        /*
        |--------------------------------------------------------------------------
        | بروزرسانی دیتابیس
        |--------------------------------------------------------------------------
        */

        if ($error === '') {

            $updateStmt = $pdo->prepare("
                UPDATE site_settings
                SET
                    about_hero_title = ?,
                    about_hero_subtitle = ?,
                    about_title = ?,
                    about_text = ?,
                    about_image = ?,
                    about_feature_1_title = ?,
                    about_feature_1_text = ?,
                    about_feature_2_title = ?,
                    about_feature_2_text = ?,
                    about_feature_3_title = ?,
                    about_feature_3_text = ?,
                    about_feature_4_title = ?,
                    about_feature_4_text = ?,
                    about_cta_title = ?,
                    about_cta_text = ?
                LIMIT 1
            ");

            $updateStmt->execute([
                $aboutHeroTitle,
                $aboutHeroSubtitle,
                $aboutTitle,
                $aboutText,
                $aboutImage,
                $feature1Title,
                $feature1Text,
                $feature2Title,
                $feature2Text,
                $feature3Title,
                $feature3Text,
                $feature4Title,
                $feature4Text,
                $aboutCtaTitle,
                $aboutCtaText
            ]);

            $message = 'اطلاعات صفحه درباره ما با موفقیت ذخیره شد.';

            $settingsStmt = $pdo->query("
                SELECT *
                FROM site_settings
                LIMIT 1
            ");

            $settings = $settingsStmt->fetch(PDO::FETCH_ASSOC);
        }
    }
}

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>مدیریت درباره ما</title>

    <link
        rel="stylesheet"
        href="../assets/css/admin.css"
    >

    <style>
        .page-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 25px;
        }

        .page-header h2 {
            margin: 0 0 7px;
        }

        .page-header p {
            margin: 0;
            color: #64748b;
        }

        .back-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 18px;
            color: #0f172a;
            background: #f1f5f9;
            border-radius: 10px;
            text-decoration: none;
            font-weight: 700;
        }

        .back-btn:hover {
            background: #e2e8f0;
        }

        .settings-form {
            display: grid;
            gap: 25px;
        }

        .settings-box {
            padding: 25px;
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 18px;
            box-shadow: 0 12px 35px rgba(15, 23, 42, .05);
        }

        .settings-box h3 {
            margin: 0 0 22px;
            color: #0f172a;
        }

        .form-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group:last-child {
            margin-bottom: 0;
        }

        .form-group.full-width {
            grid-column: 1 / -1;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #334155;
            font-weight: 700;
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 13px 14px;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            outline: none;
            font-family: inherit;
            box-sizing: border-box;
        }

        .form-group textarea {
            min-height: 130px;
            resize: vertical;
            line-height: 1.9;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
        }

        .image-preview {
            display: flex;
            align-items: center;
            justify-content: center;
            max-width: 420px;
            min-height: 240px;
            margin-bottom: 18px;
            padding: 15px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
        }

        .image-preview img {
            width: 100%;
            max-height: 320px;
            object-fit: contain;
            border-radius: 12px;
        }

        .remove-image {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 14px;
            color: #b91c1c;
            font-weight: 700;
        }

        .message {
            padding: 14px 16px;
            margin-bottom: 20px;
            color: #166534;
            background: #dcfce7;
            border: 1px solid #bbf7d0;
            border-radius: 12px;
        }

        .error {
            padding: 14px 16px;
            margin-bottom: 20px;
            color: #991b1b;
            background: #fee2e2;
            border: 1px solid #fecaca;
            border-radius: 12px;
        }

        .save-btn {
            width: 100%;
            padding: 15px 22px;
            color: #fff;
            background: #2563eb;
            border: 0;
            border-radius: 12px;
            cursor: pointer;
            font-family: inherit;
            font-size: 16px;
            font-weight: 800;
        }

        .save-btn:hover {
            background: #1d4ed8;
        }

        @media (max-width: 750px) {
            .page-header {
                align-items: flex-start;
                flex-direction: column;
            }

            .form-grid {
                grid-template-columns: 1fr;
            }

            .form-group.full-width {
                grid-column: auto;
            }
        }
    </style>

</head>
<body>

<div class="container">

    <div class="page-header">

        <div>
            <h2>مدیریت درباره ما</h2>
            <p>محتوای صفحه درباره ما را ویرایش کنید</p>
        </div>

        <a href="dashboard.php" class="back-btn">
            بازگشت به داشبورد
        </a>

    </div>

    <?php if ($message !== ''): ?>
        <div class="message">
            <?php echo htmlspecialchars($message); ?>
        </div>
    <?php endif; ?>

    <?php if ($error !== ''): ?>
        <div class="error">
            <?php echo htmlspecialchars($error); ?>
        </div>
    <?php endif; ?>

    <form
        method="POST"
        enctype="multipart/form-data"
        class="settings-form"
    >

        <input
            type="hidden"
            name="csrf_token"
            value="<?php echo htmlspecialchars($_SESSION['csrf_token']); ?>"
        >

        <div class="settings-box">

            <h3>هدر صفحه</h3>

            <div class="form-grid">

                <div class="form-group">
                    <label for="about_hero_title">عنوان اصلی</label>

                    <input
                        type="text"
                        id="about_hero_title"
                        name="about_hero_title"
                        value="<?php echo htmlspecialchars($settings['about_hero_title'] ?? ''); ?>"
                    >
                </div>

                <div class="form-group">
                    <label for="about_hero_subtitle">زیرعنوان</label>

                    <input
                        type="text"
                        id="about_hero_subtitle"
                        name="about_hero_subtitle"
                        value="<?php echo htmlspecialchars($settings['about_hero_subtitle'] ?? ''); ?>"
                    >
                </div>

            </div>

        </div>

        <div class="settings-box">

            <h3>معرفی مجموعه</h3>

            <div class="form-grid">

                <div class="form-group full-width">
                    <label for="about_title">عنوان بخش معرفی</label>

                    <input
                        type="text"
                        id="about_title"
                        name="about_title"
                        value="<?php echo htmlspecialchars($settings['about_title'] ?? ''); ?>"
                    >
                </div>

                <div class="form-group full-width">
                    <label for="about_text">متن معرفی</label>

                    <textarea
                        id="about_text"
                        name="about_text"
                    ><?php echo htmlspecialchars($settings['about_text'] ?? ''); ?></textarea>
                </div>

                <div class="form-group full-width">

                    <label for="about_image">تصویر درباره ما</label>

                    <?php if (!empty($settings['about_image'])): ?>

                        <div class="image-preview">
                            <img
                                src="../uploads/about/<?php echo htmlspecialchars($settings['about_image']); ?>"
                                alt="تصویر درباره ما"
                            >
                        </div>

                        <label class="remove-image">
                            <input
                                type="checkbox"
                                name="remove_about_image"
                                value="1"
                            >

                            حذف تصویر فعلی
                        </label>

                    <?php endif; ?>

                    <input
                        type="file"
                        id="about_image"
                        name="about_image"
                        accept=".jpg,.jpeg,.png,.webp"
                    >

                </div>

            </div>

        </div>

        <div class="settings-box">

            <h3>مزیت‌های مجموعه</h3>

            <div class="form-grid">

                <div class="form-group">
                    <label for="about_feature_1_title">عنوان مزیت اول</label>

                    <input
                        type="text"
                        id="about_feature_1_title"
                        name="about_feature_1_title"
                        value="<?php echo htmlspecialchars($settings['about_feature_1_title'] ?? ''); ?>"
                    >

                    <label for="about_feature_1_text">توضیح مزیت اول</label>

                    <textarea
                        id="about_feature_1_text"
                        name="about_feature_1_text"
                    ><?php echo htmlspecialchars($settings['about_feature_1_text'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="about_feature_2_title">عنوان مزیت دوم</label>

                    <input
                        type="text"
                        id="about_feature_2_title"
                        name="about_feature_2_title"
                        value="<?php echo htmlspecialchars($settings['about_feature_2_title'] ?? ''); ?>"
                    >

                    <label for="about_feature_2_text">توضیح مزیت دوم</label>

                    <textarea
                        id="about_feature_2_text"
                        name="about_feature_2_text"
                    ><?php echo htmlspecialchars($settings['about_feature_2_text'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="about_feature_3_title">عنوان مزیت سوم</label>

                    <input
                        type="text"
                        id="about_feature_3_title"
                        name="about_feature_3_title"
                        value="<?php echo htmlspecialchars($settings['about_feature_3_title'] ?? ''); ?>"
                    >

                    <label for="about_feature_3_text">توضیح مزیت سوم</label>

                    <textarea
                        id="about_feature_3_text"
                        name="about_feature_3_text"
                    ><?php echo htmlspecialchars($settings['about_feature_3_text'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="about_feature_4_title">عنوان مزیت چهارم</label>

                    <input
                        type="text"
                        id="about_feature_4_title"
                        name="about_feature_4_title"
                        value="<?php echo htmlspecialchars($settings['about_feature_4_title'] ?? ''); ?>"
                    >

                    <label for="about_feature_4_text">توضیح مزیت چهارم</label>

                    <textarea
                        id="about_feature_4_text"
                        name="about_feature_4_text"
                    ><?php echo htmlspecialchars($settings['about_feature_4_text'] ?? ''); ?></textarea>
                </div>

            </div>

        </div>

        <div class="settings-box">

            <h3>بخش پایانی</h3>

            <div class="form-grid">

                <div class="form-group">
                    <label for="about_cta_title">عنوان دعوت به تماس</label>

                    <input
                        type="text"
                        id="about_cta_title"
                        name="about_cta_title"
                        value="<?php echo htmlspecialchars($settings['about_cta_title'] ?? ''); ?>"
                    >
                </div>

                <div class="form-group">
                    <label for="about_cta_text">متن دعوت به تماس</label>

                    <input
                        type="text"
                        id="about_cta_text"
                        name="about_cta_text"
                        value="<?php echo htmlspecialchars($settings['about_cta_text'] ?? ''); ?>"
                    >
                </div>

            </div>

        </div>

        <button type="submit" class="save-btn">
            ذخیره تغییرات
        </button>

    </form>

</div>

</body>
</html>