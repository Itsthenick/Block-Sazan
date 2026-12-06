<?php

require_once '../includes/auth.php';
require_once '../includes/db.php';

$stmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$settings = $stmt->fetch(PDO::FETCH_ASSOC);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $hero_title = trim($_POST['hero_title'] ?? '');
    $hero_subtitle = trim($_POST['hero_subtitle'] ?? '');

    $phone = trim($_POST['phone'] ?? '');
    $email = trim($_POST['email'] ?? '');

    $instagram = trim($_POST['instagram'] ?? '');
    $telegram = trim($_POST['telegram'] ?? '');
    $whatsapp = trim($_POST['whatsapp'] ?? '');
    $bale = trim($_POST['bale'] ?? '');
    $rubika = trim($_POST['rubika'] ?? '');

    $workshop_address = trim($_POST['workshop_address'] ?? '');
    $workshop_text = trim($_POST['workshop_text'] ?? '');
    $hero_image = $settings['hero_image'] ?? '';
    $logo = $settings['logo'] ?? '';
    $location_image = $settings['location_image'] ?? '';


    /*
|--------------------------------------------------------------------------
| آپلود تصویر کارگاه
|--------------------------------------------------------------------------
*/

if (!empty($_FILES['location_image']['name'])) {

    $locationUploadDir = '../uploads/location/';

    if (!is_dir($locationUploadDir)) {
        mkdir($locationUploadDir, 0777, true);
    }

    $locationExtension = strtolower(
        pathinfo($_FILES['location_image']['name'], PATHINFO_EXTENSION)
    );

    $allowedLocationExtensions = ['jpg', 'jpeg', 'png', 'webp'];

    if (in_array($locationExtension, $allowedLocationExtensions)) {

        $locationFileName = uniqid('location_', true) . '.' . $locationExtension;
        $locationUploadPath = $locationUploadDir . $locationFileName;

        if (
            move_uploaded_file(
                $_FILES['location_image']['tmp_name'],
                $locationUploadPath
            )
        ) {

            if (
                !empty($settings['location_image']) &&
                file_exists($locationUploadDir . $settings['location_image'])
            ) {
                unlink($locationUploadDir . $settings['location_image']);
            }

            $location_image = $locationFileName;
        }
    }
}
    /*
    |--------------------------------------------------------------------------
    | آپلود تصویر Hero
    |--------------------------------------------------------------------------
    */

    if (!empty($_FILES['hero_image']['name'])) {

        $uploadDir = '../uploads/hero/';

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $extension = strtolower(
            pathinfo($_FILES['hero_image']['name'], PATHINFO_EXTENSION)
        );

        $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];

        if (in_array($extension, $allowedExtensions)) {

            $fileName = uniqid('hero_', true) . '.' . $extension;
            $uploadPath = $uploadDir . $fileName;

            if (
                move_uploaded_file(
                    $_FILES['hero_image']['tmp_name'],
                    $uploadPath
                )
            ) {

                if (
                    !empty($settings['hero_image']) &&
                    file_exists($uploadDir . $settings['hero_image'])
                ) {
                    unlink($uploadDir . $settings['hero_image']);
                }

                $hero_image = $fileName;
            }
        }
    }

    /*
    |--------------------------------------------------------------------------
    | آپلود لوگو
    |--------------------------------------------------------------------------
    */

    if (!empty($_FILES['logo']['name'])) {

        $logoUploadDir = '../uploads/logo/';

        if (!is_dir($logoUploadDir)) {
            mkdir($logoUploadDir, 0777, true);
        }

        $logoExtension = strtolower(
            pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION)
        );

        $allowedLogoExtensions = ['jpg', 'jpeg', 'png', 'webp', 'svg'];

        if (in_array($logoExtension, $allowedLogoExtensions)) {

            $logoFileName = uniqid('logo_', true) . '.' . $logoExtension;
            $logoUploadPath = $logoUploadDir . $logoFileName;

            if (
                move_uploaded_file(
                    $_FILES['logo']['tmp_name'],
                    $logoUploadPath
                )
            ) {

                if (
                    !empty($settings['logo']) &&
                    file_exists($logoUploadDir . $settings['logo'])
                ) {
                    unlink($logoUploadDir . $settings['logo']);
                }

                $logo = $logoFileName;
            }
        }
    }

    /*
    |--------------------------------------------------------------------------
    | ذخیره تنظیمات
    |--------------------------------------------------------------------------
    */

    $update = $pdo->prepare("
    UPDATE site_settings
    SET
        hero_title = ?,
        hero_subtitle = ?,
        hero_image = ?,
        logo = ?,
        phone = ?,
        email = ?,
        instagram = ?,
        telegram = ?,
        whatsapp = ?,
        bale = ?,
        rubika = ?,
        workshop_address = ?,
        workshop_text = ?,
        location_image = ?,
        last_updated = NOW()
    WHERE id = 1
");

    $update->execute([
    $hero_title,
    $hero_subtitle,
    $hero_image,
    $logo,
    $phone,
    $email,
    $instagram,
    $telegram,
    $whatsapp,
    $bale,
    $rubika,
    $workshop_address,
    $workshop_text,
    $location_image
]);

    header("Location: site-settings.php?success=1");
    exit;
}

$stmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$settings = $stmt->fetch(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>تنظیمات سایت</title>

    <link
        rel="stylesheet"
        href="../assets/css/admin.css"
    >

    <style>

        .container {
            max-width: 900px;
            margin: 40px auto;
            background: #ffffff;
            padding: 30px;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, .08);
        }

        h2 {
            margin-bottom: 25px;
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        label {
            font-weight: 600;
            margin-top: 8px;
        }

        input[type="text"],
        input[type="email"],
        textarea,
        input[type="file"] {
            width: 100%;
            padding: 12px;
            border: 1px solid #dddddd;
            border-radius: 10px;
            box-sizing: border-box;
        }

        textarea {
            resize: vertical;
        }

        .btn {
            padding: 14px 20px;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            background: #2563eb;
            color: #ffffff;
            font-size: 15px;
            font-weight: 600;
            margin-top: 15px;
        }

        .btn:hover {
            background: #1d4ed8;
        }

        .top-actions {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .back-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 18px;
            background: #f1f5f9;
            color: #0f172a;
            text-decoration: none;
            border-radius: 10px;
            font-weight: 600;
        }

        .back-btn:hover {
            background: #e2e8f0;
        }

        .success-message {
            background: #dcfce7;
            color: #166534;
            padding: 12px;
            border-radius: 10px;
            margin-bottom: 20px;
        }

        .section-title {
            margin-top: 25px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eeeeee;
            color: #2563eb;
        }

        .hero-preview img {
            width: 100%;
            max-width: 400px;
            height: 220px;
            object-fit: cover;
            border-radius: 12px;
        }

        .logo-preview {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 220px;
            min-height: 120px;
            padding: 20px;
            background: #f8fafc;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
        }

        .logo-preview img {
            max-width: 180px;
            max-height: 100px;
            object-fit: contain;
        }

    </style>

</head>

<body>

<div class="container">

    <div class="top-actions">

        <h2>تنظیمات سایت</h2>

        <a href="dashboard.php" class="back-btn">
            بازگشت به داشبورد
        </a>

    </div>

    <?php if (isset($_GET['success'])): ?>

        <div class="success-message">
            تنظیمات با موفقیت ذخیره شد.
        </div>

    <?php endif; ?>

    <form
        method="POST"
        enctype="multipart/form-data"
    >

    <h3 class="section-title">
    اطلاعات کارگاه
</h3>

<label>آدرس کارگاه</label>

<textarea
    name="workshop_address"
    rows="4"
><?php echo htmlspecialchars($settings['workshop_address'] ?? ''); ?></textarea>

<label>متن معرفی کارگاه</label>

<textarea
    name="workshop_text"
    rows="5"
><?php echo htmlspecialchars($settings['workshop_text'] ?? ''); ?></textarea>

<label>تصویر کارگاه</label>

<input
    type="file"
    name="location_image"
    accept=".jpg,.jpeg,.png,.webp"
>

<?php if (!empty($settings['location_image'])): ?>

    <div class="hero-preview">

        <img
            src="../uploads/location/<?php echo htmlspecialchars($settings['location_image']); ?>"
            alt="تصویر کارگاه"
        >

    </div>

<?php endif; ?>
        <h3 class="section-title">
            لوگوی سایت
        </h3>

        <label>آپلود لوگو</label>

        <input
            type="file"
            name="logo"
            accept=".jpg,.jpeg,.png,.webp,.svg"
        >

        <?php if (!empty($settings['logo'])): ?>

            <div class="logo-preview">

                <img
                    src="../uploads/logo/<?php echo htmlspecialchars($settings['logo']); ?>"
                    alt="لوگوی سایت"
                >

            </div>

        <?php endif; ?>


        <h3 class="section-title">
            تنظیمات Hero
        </h3>

        <label>عنوان Hero</label>

        <input
            type="text"
            name="hero_title"
            value="<?php echo htmlspecialchars($settings['hero_title'] ?? ''); ?>"
        >

        <label>زیرعنوان Hero</label>

        <textarea
            name="hero_subtitle"
            rows="5"
        ><?php echo htmlspecialchars($settings['hero_subtitle'] ?? ''); ?></textarea>

        <label>تصویر Hero</label>

        <input
            type="file"
            name="hero_image"
            accept=".jpg,.jpeg,.png,.webp"
        >

        <?php if (!empty($settings['hero_image'])): ?>

            <div class="hero-preview">

                <img
                    src="../uploads/hero/<?php echo htmlspecialchars($settings['hero_image']); ?>"
                    alt="تصویر Hero"
                >

            </div>

        <?php endif; ?>


        <h3 class="section-title">
            اطلاعات تماس
        </h3>

        <label>شماره تماس</label>

        <input
            type="text"
            name="phone"
            value="<?php echo htmlspecialchars($settings['phone'] ?? ''); ?>"
        >

        <label>ایمیل</label>

        <input
            type="email"
            name="email"
            value="<?php echo htmlspecialchars($settings['email'] ?? ''); ?>"
        >


        <h3 class="section-title">
            شبکه‌های اجتماعی
        </h3>

        <label>اینستاگرام</label>

        <input
            type="text"
            name="instagram"
            value="<?php echo htmlspecialchars($settings['instagram'] ?? ''); ?>"
        >

        <label>تلگرام</label>

        <input
            type="text"
            name="telegram"
            value="<?php echo htmlspecialchars($settings['telegram'] ?? ''); ?>"
        >

        <label>واتساپ</label>

        <input
            type="text"
            name="whatsapp"
            value="<?php echo htmlspecialchars($settings['whatsapp'] ?? ''); ?>"
        >

        <label>بله</label>

        <input
            type="text"
            name="bale"
            value="<?php echo htmlspecialchars($settings['bale'] ?? ''); ?>"
        >

        <label>روبیکا</label>

        <input
            type="text"
            name="rubika"
            value="<?php echo htmlspecialchars($settings['rubika'] ?? ''); ?>"
        >

        <button
            type="submit"
            class="btn"
        >
            ذخیره تنظیمات
        </button>

    </form>

</div>

</body>
</html>