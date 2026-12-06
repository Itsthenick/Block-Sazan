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
| افزودن مدیر جدید
|--------------------------------------------------------------------------
*/

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_admin'])) {

    if (
        empty($_POST['csrf_token']) ||
        !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])
    ) {
        $error = 'درخواست نامعتبر است.';
    } else {

        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';
        $passwordConfirm = $_POST['password_confirm'] ?? '';

        if ($username === '' || $password === '' || $passwordConfirm === '') {
            $error = 'لطفاً همه فیلدها را کامل کنید.';
        } elseif (mb_strlen($username) < 3) {
            $error = 'نام کاربری باید حداقل ۳ کاراکتر باشد.';
        } elseif (strlen($password) < 6) {
            $error = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
        } elseif ($password !== $passwordConfirm) {
            $error = 'رمز عبور و تکرار آن یکسان نیستند.';
        } else {

            $checkStmt = $pdo->prepare("
                SELECT id
                FROM admins
                WHERE username = ?
                LIMIT 1
            ");

            $checkStmt->execute([$username]);

            if ($checkStmt->fetch()) {
                $error = 'این نام کاربری قبلاً ثبت شده است.';
            } else {

                $hashedPassword = password_hash(
                    $password,
                    PASSWORD_DEFAULT
                );

                $insertStmt = $pdo->prepare("
                    INSERT INTO admins (
                        username,
                        password,
                        created_at
                    )
                    VALUES (?, ?, NOW())
                ");

                $insertStmt->execute([
                    $username,
                    $hashedPassword
                ]);

                $message = 'مدیر جدید با موفقیت اضافه شد.';
            }
        }
    }
}

/*
|--------------------------------------------------------------------------
| حذف مدیر
|--------------------------------------------------------------------------
*/

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_admin'])) {

    if (
        empty($_POST['csrf_token']) ||
        !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])
    ) {
        $error = 'درخواست نامعتبر است.';
    } else {

        $deleteId = (int) ($_POST['admin_id'] ?? 0);

        if ($deleteId <= 0) {
            $error = 'مدیر نامعتبر است.';
        } elseif ($deleteId === (int) $_SESSION['admin_id']) {
            $error = 'نمی‌توانید حسابی را که با آن وارد شده‌اید حذف کنید.';
        } else {

            $countStmt = $pdo->query("
                SELECT COUNT(*)
                FROM admins
            ");

            $adminsCount = (int) $countStmt->fetchColumn();

            if ($adminsCount <= 1) {
                $error = 'حذف آخرین مدیر سیستم امکان‌پذیر نیست.';
            } else {

                $deleteStmt = $pdo->prepare("
                    DELETE FROM admins
                    WHERE id = ?
                    LIMIT 1
                ");

                $deleteStmt->execute([$deleteId]);

                if ($deleteStmt->rowCount() > 0) {
                    $message = 'مدیر با موفقیت حذف شد.';
                } else {
                    $error = 'مدیر موردنظر پیدا نشد.';
                }
            }
        }
    }
}

/*
|--------------------------------------------------------------------------
| دریافت مدیران
|--------------------------------------------------------------------------
*/

$adminsStmt = $pdo->query("
    SELECT
        id,
        username,
        created_at
    FROM admins
    ORDER BY id DESC
");

$admins = $adminsStmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>مدیریت مدیران</title>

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
            margin: 0 0 6px;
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

        .admins-layout {
            display: grid;
            grid-template-columns: 380px minmax(0, 1fr);
            gap: 25px;
            align-items: start;
        }

        .panel-box {
            padding: 25px;
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 18px;
            box-shadow: 0 12px 35px rgba(15, 23, 42, .06);
        }

        .panel-box h3 {
            margin-top: 0;
            margin-bottom: 22px;
        }

        .form-group {
            margin-bottom: 18px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #334155;
            font-weight: 700;
        }

        .form-group input {
            width: 100%;
            padding: 13px 14px;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            outline: none;
            font-family: inherit;
            box-sizing: border-box;
        }

        .form-group input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
        }

        .submit-btn {
            width: 100%;
            padding: 13px 18px;
            color: #fff;
            background: #2563eb;
            border: 0;
            border-radius: 10px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 800;
        }

        .submit-btn:hover {
            background: #1d4ed8;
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

        .admins-table {
            width: 100%;
            border-collapse: collapse;
        }

        .admins-table th,
        .admins-table td {
            padding: 15px;
            text-align: right;
            border-bottom: 1px solid #e2e8f0;
        }

        .admins-table th {
            color: #475569;
            background: #f8fafc;
            font-size: 14px;
        }

        .admins-table tr:last-child td {
            border-bottom: 0;
        }

        .current-admin {
            display: inline-flex;
            margin-right: 8px;
            padding: 4px 9px;
            color: #1d4ed8;
            background: #dbeafe;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 800;
        }

        .delete-btn {
            padding: 9px 14px;
            color: #fff;
            background: #dc2626;
            border: 0;
            border-radius: 9px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 700;
        }

        .delete-btn:hover {
            background: #b91c1c;
        }

        .delete-btn:disabled {
            cursor: not-allowed;
            opacity: .45;
        }

        .empty-state {
            padding: 25px;
            color: #64748b;
            text-align: center;
        }

        @media (max-width: 850px) {
            .admins-layout {
                grid-template-columns: 1fr;
            }

            .page-header {
                align-items: flex-start;
                flex-direction: column;
            }

            .admins-table {
                min-width: 650px;
            }

            .table-wrapper {
                overflow-x: auto;
            }
        }
    </style>
</head>
<body>

<div class="container">

    <div class="page-header">

        <div>
            <h2>مدیریت مدیران</h2>
            <p>افزودن و حذف حساب‌های مدیر پنل</p>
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

    <div class="admins-layout">

        <div class="panel-box">

            <h3>افزودن مدیر جدید</h3>

            <form method="POST">

                <input
                    type="hidden"
                    name="csrf_token"
                    value="<?php echo htmlspecialchars($_SESSION['csrf_token']); ?>"
                >

                <div class="form-group">
                    <label for="username">نام کاربری</label>

                    <input
                        type="text"
                        id="username"
                        name="username"
                        minlength="3"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password">رمز عبور</label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        minlength="6"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password_confirm">تکرار رمز عبور</label>

                    <input
                        type="password"
                        id="password_confirm"
                        name="password_confirm"
                        minlength="6"
                        required
                    >
                </div>

                <button
                    type="submit"
                    name="add_admin"
                    class="submit-btn"
                >
                    افزودن مدیر
                </button>

            </form>

        </div>

        <div class="panel-box">

            <h3>فهرست مدیران</h3>

            <div class="table-wrapper">

                <?php if (count($admins) > 0): ?>

                    <table class="admins-table">

                        <thead>
                        <tr>
                            <th>نام کاربری</th>
                            <th>تاریخ ایجاد</th>
                            <th>عملیات</th>
                        </tr>
                        </thead>

                        <tbody>

                        <?php foreach ($admins as $admin): ?>

                            <tr>

                                <td>
                                    <?php echo htmlspecialchars($admin['username']); ?>

                                    <?php if ((int) $admin['id'] === (int) $_SESSION['admin_id']): ?>
                                        <span class="current-admin">
                                            حساب فعلی
                                        </span>
                                    <?php endif; ?>
                                </td>

                                <td>
                                    <?php echo htmlspecialchars($admin['created_at']); ?>
                                </td>

                                <td>

                                    <form
                                        method="POST"
                                        onsubmit="return confirm('این مدیر حذف شود؟');"
                                    >

                                        <input
                                            type="hidden"
                                            name="csrf_token"
                                            value="<?php echo htmlspecialchars($_SESSION['csrf_token']); ?>"
                                        >

                                        <input
                                            type="hidden"
                                            name="admin_id"
                                            value="<?php echo (int) $admin['id']; ?>"
                                        >

                                        <button
                                            type="submit"
                                            name="delete_admin"
                                            class="delete-btn"
                                            <?php
                                            if (
                                                (int) $admin['id'] ===
                                                (int) $_SESSION['admin_id']
                                            ) {
                                                echo 'disabled';
                                            }
                                            ?>
                                        >
                                            حذف
                                        </button>

                                    </form>

                                </td>

                            </tr>

                        <?php endforeach; ?>

                        </tbody>

                    </table>

                <?php else: ?>

                    <div class="empty-state">
                        هیچ مدیری ثبت نشده است.
                    </div>

                <?php endif; ?>

            </div>

        </div>

    </div>

</div>

</body>
</html>