import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'block-sazan.db');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  description TEXT,
  dimensions TEXT,
  main_image TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  is_featured INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_listing ON products(is_active, is_featured, sort_order);

CREATE TABLE IF NOT EXISTS product_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id);

CREATE TABLE IF NOT EXISTS homepage_sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS homepage_content (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL DEFAULT '',
  content TEXT
);

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  hero_title TEXT, hero_subtitle TEXT, hero_image TEXT, logo TEXT, description TEXT,
  phone TEXT, email TEXT, instagram TEXT, telegram TEXT, whatsapp TEXT, bale TEXT, rubika TEXT,
  workshop_address TEXT, workshop_text TEXT, location_image TEXT,
  about_hero_title TEXT, about_hero_subtitle TEXT, about_title TEXT, about_text TEXT, about_image TEXT,
  about_feature_1_title TEXT, about_feature_1_text TEXT,
  about_feature_2_title TEXT, about_feature_2_text TEXT,
  about_feature_3_title TEXT, about_feature_3_text TEXT,
  about_feature_4_title TEXT, about_feature_4_text TEXT,
  about_cta_title TEXT, about_cta_text TEXT,
  last_updated TEXT
);
`;

function init(db: Database.Database) {
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);

  db.prepare(
    `INSERT OR IGNORE INTO site_settings
       (id, hero_title, hero_subtitle, description, about_hero_title, about_title, last_updated)
     VALUES (1, 'بلوک‌سازان', 'تولیدکننده انواع بلوک سبک و سنگین',
       'تولیدکننده انواع بلوک سبک و سنگین، آماده ارائه خدمات به سراسر کشور.',
       'درباره ما', 'درباره بلوک‌سازان', datetime('now'))`
  ).run();

  const hasContent = db.prepare('SELECT 1 FROM homepage_content LIMIT 1').get();
  if (!hasContent) {
    db.prepare('INSERT INTO homepage_content (title, content) VALUES (?, ?)').run(
      'معرفی محصولات',
      'متن معرفی محصولات را از پنل مدیریت ویرایش کنید.'
    );
  }

  const hasCategories = db.prepare('SELECT 1 FROM categories LIMIT 1').get();
  if (!hasCategories) {
    const ins = db.prepare('INSERT INTO categories (name) VALUES (?)');
    ['بلوک سبک', 'بلوک سنگین', 'بلوک دیواری'].forEach((n) => ins.run(n));
  }

  const hasAdmin = db.prepare('SELECT 1 FROM admins LIMIT 1').get();
  if (!hasAdmin) {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (username && password) {
      db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run(
        username,
        bcrypt.hashSync(password, 10)
      );
    } else if (process.env.NODE_ENV !== 'production') {
      db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run(
        'admin',
        bcrypt.hashSync('admin1234', 10)
      );
      console.warn(
        '\n[block-sazan] ادمین پیش‌فرض ساخته شد: admin / admin1234 (فقط برای توسعه — رمز را در پنل عوض کنید)\n'
      );
    }
  }
}

const globalForDb = globalThis as unknown as { __blockDb?: Database.Database };

function open(): Database.Database {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  init(db);
  return db;
}

export const db: Database.Database = (globalForDb.__blockDb ??= open());

export function touchLastUpdated() {
  db.prepare("UPDATE site_settings SET last_updated = datetime('now') WHERE id = 1").run();
}

/* ---------- types ---------- */

export type Product = {
  id: number;
  category_id: number | null;
  category_name?: string | null;
  title: string;
  short_description: string | null;
  description: string | null;
  dimensions: string | null;
  main_image: string | null;
  is_active: number;
  is_featured: number;
  sort_order: number;
};

export type Category = { id: number; name: string };
export type ProductImage = { id: number; product_id: number; image_name: string };
export type HomepageSection = {
  id: number;
  title: string;
  description: string | null;
  image: string | null;
  sort_order: number;
  is_active: number;
};
export type SiteSettings = Record<string, string | null> & { id: number; last_updated: string | null };

export function getSettings(): SiteSettings {
  return db.prepare('SELECT * FROM site_settings WHERE id = 1').get() as SiteSettings;
}
