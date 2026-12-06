<?php

/*
| ساخت (یا تغییر رمز) ادمین از طریق ترمینال:
|   php database/create-admin.php <username> <password>
| رمز با password_hash ذخیره می‌شود، مثل پنل مدیریت.
*/

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('CLI only');
}

if ($argc !== 3) {
    fwrite(STDERR, "Usage: php database/create-admin.php <username> <password>\n");
    exit(1);
}

[, $username, $password] = $argv;

if (strlen($password) < 8) {
    fwrite(STDERR, "Password must be at least 8 characters.\n");
    exit(1);
}

require_once __DIR__ . '/../includes/db.php';

$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare('
    INSERT INTO admins (username, password)
    VALUES (?, ?)
    ON DUPLICATE KEY UPDATE password = VALUES(password)
');
$stmt->execute([$username, $hash]);

echo "Admin '{$username}' is ready.\n";
