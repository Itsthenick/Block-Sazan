<?php
http_response_code(404);

require_once 'includes/db.php';

$settingsStmt = $pdo->query("SELECT * FROM site_settings LIMIT 1");
$siteSettings = $settingsStmt->fetch(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>صفحه پیدا نشد | بلوک سازان</title>

    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/png" href="assets/images/favicon.png">

    <style>
        * {
            box-sizing: border-box;
        }

        html,
        body {
            min-height: 100%;
            margin: 0;
        }

        body {
            font-family: Vazirmatn, Tahoma, Arial, sans-serif;
            background:
                radial-gradient(
                    circle at 15% 20%,
                    rgba(37, 99, 235, 0.15),
                    transparent 28%
                ),
                radial-gradient(
                    circle at 85% 80%,
                    rgba(96, 165, 250, 0.18),
                    transparent 30%
                ),
                #f8fafc;
            color: #0f172a;
        }

        a {
            color: inherit;
            text-decoration: none;
        }

        .error-page {
            position: relative;
            min-height: 100vh;
            padding: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .error-page::before,
        .error-page::after {
            content: "";
            position: absolute;
            border-radius: 999px;
            filter: blur(2px);
            pointer-events: none;
        }

        .error-page::before {
            width: 280px;
            height: 280px;
            top: -100px;
            right: -80px;
            background: rgba(37, 99, 235, 0.12);
        }

        .error-page::after {
            width: 220px;
            height: 220px;
            left: -70px;
            bottom: -70px;
            background: rgba(96, 165, 250, 0.16);
        }

        .error-card {
            position: relative;
            z-index: 1;
            width: min(100%, 850px);
            padding: 55px 40px;
            text-align: center;
            background: rgba(255, 255, 255, 0.82);
            border: 1px solid rgba(226, 232, 240, 0.9);
            border-radius: 32px;
            box-shadow: 0 30px 80px rgba(15, 23, 42, 0.12);
            backdrop-filter: blur(18px);
        }

        .error-logo {
            margin-bottom: 28px;
        }

        .error-logo img {
            max-width: 145px;
            max-height: 70px;
            object-fit: contain;
        }

        .error-brand {
            display: inline-block;
            color: #2563eb;
            font-size: 24px;
            font-weight: 900;
        }

        .block-icon {
            width: 145px;
            height: 145px;
            margin: 0 auto 22px;
            padding: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 30px;
            background: linear-gradient(145deg, #eff6ff, #dbeafe);
            box-shadow:
                0 22px 45px rgba(37, 99, 235, 0.18),
                inset 0 1px 0 rgba(255, 255, 255, 0.9);
            animation: floatBlock 3.5s ease-in-out infinite;
        }

        .block-icon img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .error-code {
            margin: 0;
            color: #2563eb;
            font-size: clamp(75px, 15vw, 145px);
            font-weight: 950;
            line-height: 0.9;
            letter-spacing: -8px;
            text-shadow: 0 14px 30px rgba(37, 99, 235, 0.18);
        }

        .error-title {
            margin: 26px 0 12px;
            font-size: clamp(24px, 4vw, 38px);
            font-weight: 900;
        }

        .error-text {
            max-width: 590px;
            margin: 0 auto;
            color: #64748b;
            font-size: 17px;
            line-height: 2;
        }

        .error-actions {
            margin-top: 34px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            flex-wrap: wrap;
        }

        .error-btn {
            min-width: 170px;
            min-height: 52px;
            padding: 0 22px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            border-radius: 14px;
            font-size: 15px;
            font-weight: 800;
            transition:
                transform 0.2s ease,
                box-shadow 0.2s ease,
                background 0.2s ease;
        }

        .error-btn:hover {
            transform: translateY(-3px);
        }

        .error-btn.primary {
            color: #fff;
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            box-shadow: 0 14px 30px rgba(37, 99, 235, 0.25);
        }

        .error-btn.primary:hover {
            box-shadow: 0 18px 38px rgba(37, 99, 235, 0.32);
        }

        .error-btn.secondary {
            color: #2563eb;
            background: #eff6ff;
            border: 1px solid #bfdbfe;
        }

        .error-btn.secondary:hover {
            background: #dbeafe;
        }

        .error-footer {
            margin-top: 32px;
            color: #94a3b8;
            font-size: 13px;
        }

        @keyframes floatBlock {
            0%,
            100% {
                transform: translateY(0) rotate(-1deg);
            }

            50% {
                transform: translateY(-12px) rotate(1deg);
            }
        }

        @media (max-width: 600px) {
            .error-page {
                padding: 18px;
            }

            .error-card {
                padding: 38px 18px;
                border-radius: 24px;
            }

            .block-icon {
                width: 115px;
                height: 115px;
                border-radius: 24px;
            }

            .error-code {
                letter-spacing: -5px;
            }

            .error-text {
                font-size: 15px;
            }

            .error-actions {
                flex-direction: column;
            }

            .error-btn {
                width: 100%;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .block-icon {
                animation: none;
            }
        }
    </style>
</head>

<body>
    <main class="error-page">
        <section class="error-card">

            <div class="error-logo">
                <?php if (!empty($siteSettings['logo'])): ?>
                    <a href="index.php">
                        <img
                            src="uploads/logo/<?php echo htmlspecialchars($siteSettings['logo']); ?>"
                            alt="لوگوی بلوک سازان"
                        >
                    </a>
                <?php else: ?>
                    <a href="index.php" class="error-brand">
                        بلوک سازان
                    </a>
                <?php endif; ?>
            </div>

            <div class="block-icon">
                <img
                    src="assets/images/favicon.png"
                    alt="بلوک آبی"
                >
            </div>

            <h1 class="error-code">404</h1>

            <h2 class="error-title">
                صفحه مورد نظر پیدا نشد
            </h2>

            <p class="error-text">
                احتمالاً آدرس را اشتباه وارد کرده‌اید، صفحه حذف شده
                یا به آدرس دیگری منتقل شده است.
            </p>

            <div class="error-actions">
                <a href="index.php" class="error-btn primary">
                    بازگشت به صفحه اصلی
                </a>

                <a href="products.php" class="error-btn secondary">
                    مشاهده محصولات
                </a>
            </div>

            <div class="error-footer">
                خطای ۴۰۴ — بلوک سازان
            </div>

        </section>
    </main>
</body>
</html>