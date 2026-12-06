'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db, touchLastUpdated, type Product, type ProductImage } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { deleteUpload, saveUpload } from '@/lib/uploads';
import { file, flag, int, str, type FormState } from '@/lib/form';

function done() {
  touchLastUpdated();
  revalidatePath('/', 'layout');
}

export async function saveProduct(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();

  const title = str(fd, 'title');
  if (!title) return { error: 'نام محصول نمی‌تواند خالی باشد.' };

  const categoryId = int(fd, 'category_id', 0) || null;
  const existing = id ? (db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Product | undefined) : undefined;
  if (id && !existing) return { error: 'محصول پیدا نشد.' };

  let mainImage = existing?.main_image ?? null;
  const up = await saveUpload(file(fd, 'main_image'), 'products');
  if (up && 'error' in up) return { error: up.error };
  if (up) {
    await deleteUpload('products', mainImage);
    mainImage = up.name;
  }

  const values = [
    title,
    categoryId,
    str(fd, 'short_description'),
    str(fd, 'description'),
    str(fd, 'dimensions'),
    flag(fd, 'is_active'),
    flag(fd, 'is_featured'),
    int(fd, 'sort_order', 0),
    mainImage,
  ];

  if (id) {
    db.prepare(
      `UPDATE products SET title=?, category_id=?, short_description=?, description=?, dimensions=?,
       is_active=?, is_featured=?, sort_order=?, main_image=? WHERE id=?`
    ).run(...values, id);
  } else {
    db.prepare(
      `INSERT INTO products (title, category_id, short_description, description, dimensions,
       is_active, is_featured, sort_order, main_image) VALUES (?,?,?,?,?,?,?,?,?)`
    ).run(...values);
  }

  done();
  redirect('/admin/products');
}

export async function deleteProduct(id: number) {
  await requireAdmin();
  const p = db.prepare('SELECT main_image FROM products WHERE id = ?').get(id) as { main_image: string | null } | undefined;
  if (p) {
    const gallery = db.prepare('SELECT image_name FROM product_images WHERE product_id = ?').all(id) as ProductImage[];
    await deleteUpload('products', p.main_image);
    for (const g of gallery) await deleteUpload('products', g.image_name);
    db.prepare('DELETE FROM products WHERE id = ?').run(id); // gallery rows cascade
    done();
  }
  redirect('/admin/products');
}

export async function addGalleryImage(productId: number, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  if (!db.prepare('SELECT 1 FROM products WHERE id = ?').get(productId)) return { error: 'محصول پیدا نشد.' };

  const up = await saveUpload(file(fd, 'image'), 'products');
  if (!up) return { error: 'یک تصویر انتخاب کنید.' };
  if ('error' in up) return { error: up.error };

  db.prepare('INSERT INTO product_images (product_id, image_name) VALUES (?, ?)').run(productId, up.name);
  done();
  return { success: 'تصویر اضافه شد.' };
}

export async function deleteGalleryImage(productId: number, imageId: number) {
  await requireAdmin();
  const img = db
    .prepare('SELECT * FROM product_images WHERE id = ? AND product_id = ?')
    .get(imageId, productId) as ProductImage | undefined;
  if (img) {
    await deleteUpload('products', img.image_name);
    db.prepare('DELETE FROM product_images WHERE id = ?').run(imageId);
    done();
  }
  redirect(`/admin/products/${productId}/images`);
}
