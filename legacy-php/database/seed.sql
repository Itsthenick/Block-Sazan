-- Block Sazan — initial data
-- اجرا بعد از schema.sql. ادمین اولیه با database/create-admin.php ساخته می‌شود
-- (رمز عبور داخل گیت ذخیره نمی‌شود).

USE `block_site`;

SET NAMES utf8mb4;

-- رکورد تک‌گانه تنظیمات سایت (کد با WHERE id = 1 کار می‌کند)
INSERT INTO `site_settings`
    (`id`, `hero_title`, `hero_subtitle`, `description`, `about_hero_title`, `about_title`, `last_updated`)
VALUES
    (1,
     'بلوک‌سازان',
     'تولیدکننده انواع بلوک سبک و سنگین',
     'تولیدکننده انواع بلوک سبک و سنگین، آماده ارائه خدمات به سراسر کشور.',
     'درباره ما',
     'درباره بلوک‌سازان',
     NOW())
ON DUPLICATE KEY UPDATE `id` = `id`;

-- رکورد تک‌گانه «معرفی محصولات» صفحه اصلی
INSERT INTO `homepage_content` (`id`, `title`, `content`)
VALUES (1, 'معرفی محصولات', 'متن معرفی محصولات را از پنل مدیریت ویرایش کنید.')
ON DUPLICATE KEY UPDATE `id` = `id`;

-- چند دسته‌بندی نمونه
INSERT IGNORE INTO `categories` (`name`) VALUES
    ('بلوک سبک'),
    ('بلوک سنگین'),
    ('بلوک دیواری');
