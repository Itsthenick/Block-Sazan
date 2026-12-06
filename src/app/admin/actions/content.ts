'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db, touchLastUpdated, type HomepageSection } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { deleteUpload, saveUpload } from '@/lib/uploads';
import { file, flag, int, str, type FormState } from '@/lib/form';

function done() {
  touchLastUpdated();
  revalidatePath('/', 'layout');
}

/* ---------- categories ---------- */

export async function addCategory(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const name = str(fd, 'name');
  if (!name) return { error: 'نام دسته‌بندی نمی‌تواند خالی باشد.' };
  if (db.prepare('SELECT 1 FROM categories WHERE name = ?').get(name)) {
    return { error: 'این دسته‌بندی قبلاً ثبت شده است.' };
  }
  db.prepare('INSERT INTO categories (name) VALUES (?)').run(name);
  revalidatePath('/', 'layout');
  return { success: 'دسته‌بندی با موفقیت اضافه شد.' };
}

export async function deleteCategory(id: number) {
  await requireAdmin();
  db.prepare('DELETE FROM categories WHERE id = ?').run(id); // products keep existing, category_id -> NULL
  revalidatePath('/', 'layout');
  redirect('/admin/categories');
}

/* ---------- homepage sections ---------- */

export async function saveSection(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const title = str(fd, 'title');
  if (!title) return { error: 'عنوان نمی‌تواند خالی باشد.' };

  const existing = id
    ? (db.prepare('SELECT * FROM homepage_sections WHERE id = ?').get(id) as HomepageSection | undefined)
    : undefined;
  if (id && !existing) return { error: 'بخش پیدا نشد.' };

  let image = existing?.image ?? null;
  const up = await saveUpload(file(fd, 'image'), 'homepage');
  if (up && 'error' in up) return { error: up.error };
  if (up) {
    await deleteUpload('homepage', image);
    image = up.name;
  }

  const values = [title, str(fd, 'description'), image, int(fd, 'sort_order', 0), flag(fd, 'is_active')];
  if (id) {
    db.prepare('UPDATE homepage_sections SET title=?, description=?, image=?, sort_order=?, is_active=? WHERE id=?').run(
      ...values,
      id
    );
  } else {
    db.prepare(
      'INSERT INTO homepage_sections (title, description, image, sort_order, is_active) VALUES (?,?,?,?,?)'
    ).run(...values);
  }
  done();
  redirect('/admin/homepage');
}

export async function deleteSection(id: number) {
  await requireAdmin();
  const s = db.prepare('SELECT image FROM homepage_sections WHERE id = ?').get(id) as { image: string | null } | undefined;
  if (s) {
    await deleteUpload('homepage', s.image);
    db.prepare('DELETE FROM homepage_sections WHERE id = ?').run(id);
    done();
  }
  redirect('/admin/homepage');
}

/* ---------- homepage intro text ---------- */

export async function saveHomepageContent(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const title = str(fd, 'title');
  const content = str(fd, 'content');
  if (!title || !content) return { error: 'عنوان و متن الزامی است.' };

  const row = db.prepare('SELECT id FROM homepage_content LIMIT 1').get() as { id: number } | undefined;
  if (row) db.prepare('UPDATE homepage_content SET title=?, content=? WHERE id=?').run(title, content, row.id);
  else db.prepare('INSERT INTO homepage_content (title, content) VALUES (?, ?)').run(title, content);

  revalidatePath('/', 'layout');
  return { success: 'تغییرات ذخیره شد.' };
}
