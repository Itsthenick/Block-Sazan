-- Block Sazan — database schema
-- Rebuilt from the queries used in the PHP code.
-- Engine: MySQL 8 / MariaDB 10.4+ (InnoDB, utf8mb4)

CREATE DATABASE IF NOT EXISTS `block_site`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE `block_site`;

SET NAMES utf8mb4;

-- ---------------------------------------------------------------------------
-- admins: پنل مدیریت (login.php, admins.php)
-- password = password_hash() output (bcrypt/argon2, max ~255 chars)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admins` (
    `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `username`   VARCHAR(50)  NOT NULL,
    `password`   VARCHAR(255) NOT NULL,
    `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_admins_username` (`username`)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- categories: دسته‌بندی محصولات (admin/categories.php)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
    `id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(150) NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_categories_name` (`name`)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- products: محصولات (admin/add-product.php, edit-product.php, products.php ...)
-- حذف دسته‌بندی => category_id می‌شود NULL (محصول حذف نمی‌شود)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
    `id`                INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `category_id`       INT UNSIGNED NULL,
    `title`             VARCHAR(255) NOT NULL,
    `short_description` TEXT         NULL,
    `description`       MEDIUMTEXT   NULL,
    `dimensions`        VARCHAR(255) NULL,
    `main_image`        VARCHAR(255) NULL,
    `is_active`         TINYINT(1)   NOT NULL DEFAULT 1,
    `is_featured`       TINYINT(1)   NOT NULL DEFAULT 0,
    `sort_order`        INT          NOT NULL DEFAULT 0,
    `created_at`        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_products_category` (`category_id`),
    KEY `idx_products_listing` (`is_active`, `is_featured`, `sort_order`),
    CONSTRAINT `fk_products_category`
        FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
        ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- product_images: گالری هر محصول (admin/product-images.php, product.php)
-- حذف محصول => عکس‌های دیتابیسش هم حذف می‌شود
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_images` (
    `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `product_id` INT UNSIGNED NOT NULL,
    `image_name` VARCHAR(255) NOT NULL,
    `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_product_images_product` (`product_id`),
    CONSTRAINT `fk_product_images_product`
        FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- homepage_sections: بخش‌های صفحه اصلی (admin/*homepage-section*.php, index.php)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `homepage_sections` (
    `id`          INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title`       VARCHAR(255) NOT NULL,
    `description` TEXT         NULL,
    `image`       VARCHAR(255) NULL,
    `sort_order`  INT          NOT NULL DEFAULT 0,
    `is_active`   TINYINT(1)   NOT NULL DEFAULT 1,
    PRIMARY KEY (`id`),
    KEY `idx_homepage_sections_listing` (`is_active`, `sort_order`)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- homepage_content: متن «معرفی محصولات» صفحه اصلی (admin/homepage-content.php)
-- تک‌رکوردی
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `homepage_content` (
    `id`      INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title`   VARCHAR(255) NOT NULL DEFAULT '',
    `content` MEDIUMTEXT   NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- site_settings: تنظیمات کل سایت — تک‌رکوردی (id = 1)
-- کد با WHERE id = 1 آپدیت می‌کند و با LIMIT 1 می‌خواند
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_settings` (
    `id`                    INT UNSIGNED NOT NULL AUTO_INCREMENT,

    -- عمومی / هیرو
    `hero_title`            VARCHAR(255) NULL,
    `hero_subtitle`         TEXT         NULL,
    `hero_image`            VARCHAR(255) NULL,
    `logo`                  VARCHAR(255) NULL,
    `description`           TEXT         NULL,   -- توضیح فوتر (contact.php)

    -- راه‌های ارتباطی
    `phone`                 VARCHAR(50)  NULL,
    `email`                 VARCHAR(190) NULL,
    `instagram`             VARCHAR(255) NULL,
    `telegram`              VARCHAR(255) NULL,
    `whatsapp`              VARCHAR(255) NULL,
    `bale`                  VARCHAR(255) NULL,
    `rubika`                VARCHAR(255) NULL,

    -- کارگاه
    `workshop_address`      TEXT         NULL,
    `workshop_text`         TEXT         NULL,
    `location_image`        VARCHAR(255) NULL,

    -- صفحه درباره ما
    `about_hero_title`      VARCHAR(255) NULL,
    `about_hero_subtitle`   TEXT         NULL,
    `about_title`           VARCHAR(255) NULL,
    `about_text`            MEDIUMTEXT   NULL,
    `about_image`           VARCHAR(255) NULL,
    `about_feature_1_title` VARCHAR(255) NULL,
    `about_feature_1_text`  TEXT         NULL,
    `about_feature_2_title` VARCHAR(255) NULL,
    `about_feature_2_text`  TEXT         NULL,
    `about_feature_3_title` VARCHAR(255) NULL,
    `about_feature_3_text`  TEXT         NULL,
    `about_feature_4_title` VARCHAR(255) NULL,
    `about_feature_4_text`  TEXT         NULL,
    `about_cta_title`       VARCHAR(255) NULL,
    `about_cta_text`        TEXT         NULL,

    -- تاریخ «آخرین بروزرسانی» که در صفحه اصلی به شمسی نمایش داده می‌شود
    `last_updated`          DATETIME     NULL,

    PRIMARY KEY (`id`)
) ENGINE=InnoDB;
