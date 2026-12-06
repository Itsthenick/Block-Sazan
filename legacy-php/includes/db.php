<?php

/*
| اتصال دیتابیس.
| مقادیر از متغیرهای محیطی خوانده می‌شود تا رمز واقعی داخل گیت نرود:
|   DB_HOST, DB_NAME, DB_USER, DB_PASS
| اگر تنظیم نشده بودند، مقادیر پیش‌فرض محیط توسعه محلی استفاده می‌شود.
| (برای هاست، می‌توان فایل includes/config.local.php ساخت که آرایه برگرداند.)
*/

$local = [];
$localFile = __DIR__ . '/config.local.php';
if (is_file($localFile)) {
    $local = require $localFile;
}

$host     = getenv('DB_HOST') ?: ($local['host'] ?? 'localhost');
$dbname   = getenv('DB_NAME') ?: ($local['name'] ?? 'block_site');
$username = getenv('DB_USER') ?: ($local['user'] ?? 'root');
$password = getenv('DB_PASS');
if ($password === false) {
    $password = $local['pass'] ?? 'root';
}

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    error_log('DB connection failed: ' . $e->getMessage());
    http_response_code(500);
    die('Database connection failed.');
}
