'use server';

import { revalidatePath } from 'next/cache';
import { db, getSettings, touchLastUpdated } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { deleteUpload, saveUpload, type UploadDir } from '@/lib/uploads';
import { file, flag, normalizeUrl, str, type FormState } from '@/lib/form';

async function replaceImage(
  fd: FormData,
  field: string,
  dir: UploadDir,
  current: string | null
): Promise<{ name: string | null } | { error: string }> {
  const up = await saveUpload(file(fd, field), dir);
  if (up && 'error' in up) return { error: up.error };
  if (up) {
    await deleteUpload(dir, current);
    return { name: up.name };
  }
  return { name: current };
}

export async function saveSiteSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const s = getSettings();

  const hero = await replaceImage(fd, 'hero_image', 'hero', s.hero_image);
  if ('error' in hero) return { error: hero.error };
  const logo = await replaceImage(fd, 'logo', 'logo', s.logo);
  if ('error' in logo) return { error: logo.error };
  const location = await replaceImage(fd, 'location_image', 'location', s.location_image);
  if ('error' in location) return { error: location.error };

  db.prepare(
    `UPDATE site_settings SET
       hero_title=?, hero_subtitle=?, hero_image=?, logo=?, description=?,
       phone=?, email=?, instagram=?, telegram=?, whatsapp=?, bale=?, rubika=?,
       workshop_address=?, workshop_text=?, location_image=?, last_updated=datetime('now')
     WHERE id = 1`
  ).run(
    str(fd, 'hero_title'),
    str(fd, 'hero_subtitle'),
    hero.name,
    logo.name,
    str(fd, 'description'),
    str(fd, 'phone'),
    str(fd, 'email'),
    normalizeUrl(str(fd, 'instagram')),
    normalizeUrl(str(fd, 'telegram')),
    normalizeUrl(str(fd, 'whatsapp')),
    normalizeUrl(str(fd, 'bale')),
    normalizeUrl(str(fd, 'rubika')),
    str(fd, 'workshop_address'),
    str(fd, 'workshop_text'),
    location.name
  );

  revalidatePath('/', 'layout');
  return { success: 'تنظیمات با موفقیت ذخیره شد.' };
}

export async function saveAboutSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const s = getSettings();

  let aboutImage = s.about_image;
  if (flag(fd, 'remove_about_image')) {
    await deleteUpload('about', aboutImage);
    aboutImage = null;
  }
  const img = await replaceImage(fd, 'about_image', 'about', aboutImage);
  if ('error' in img) return { error: img.error };

  const fields = [
    'about_hero_title',
    'about_hero_subtitle',
    'about_title',
    'about_text',
    'about_feature_1_title',
    'about_feature_1_text',
    'about_feature_2_title',
    'about_feature_2_text',
    'about_feature_3_title',
    'about_feature_3_text',
    'about_feature_4_title',
    'about_feature_4_text',
    'about_cta_title',
    'about_cta_text',
  ];

  db.prepare(
    `UPDATE site_settings SET ${fields.map((f) => `${f}=?`).join(', ')}, about_image=?, last_updated=datetime('now') WHERE id = 1`
  ).run(...fields.map((f) => str(fd, f)), img.name);

  revalidatePath('/', 'layout');
  return { success: 'تنظیمات صفحه درباره ما ذخیره شد.' };
}
