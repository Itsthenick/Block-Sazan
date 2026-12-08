import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

export const UPLOAD_ROOT = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');

export type UploadDir = 'products' | 'logo' | 'hero' | 'location' | 'homepage' | 'about';

const MAX_BYTES = 15 * 1024 * 1024; // input cap; images are shrunk before saving

/** Longest side in px per folder, and WebP quality. */
const MAX_SIDE: Record<UploadDir, number> = { logo: 600, hero: 2000, location: 1600, about: 1600, homepage: 1600, products: 1600 };
const QUALITY = 80;

/** Resize + convert to WebP (keeps transparency, applies EXIF rotation, strips metadata). */
export async function optimizeImage(input: Buffer, dir: UploadDir): Promise<Buffer> {
  const side = MAX_SIDE[dir];
  return sharp(input, { limitInputPixels: 80_000_000 })
    .rotate()
    .resize({ width: side, height: side, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer();
}
const EXT_OK = ['jpg', 'jpeg', 'png', 'webp'];

function sniff(buf: Buffer): string | null {
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return 'png';
  if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP')
    return 'webp';
  return null;
}

export type SaveResult = { name: string } | { error: string } | null;

/** Returns null if no file was chosen. Validates extension, size and real file signature. */
export async function saveUpload(file: File | null | undefined, dir: UploadDir): Promise<SaveResult> {
  if (!file || typeof file === 'string' || file.size === 0) return null;

  const ext = path.extname(file.name).slice(1).toLowerCase();
  if (!EXT_OK.includes(ext)) return { error: 'فرمت عکس باید jpg، jpeg، png یا webp باشد.' };
  if (file.size > MAX_BYTES) return { error: 'حجم عکس نباید بیشتر از ۱۵ مگابایت باشد.' };

  const buf = Buffer.from(await file.arrayBuffer());
  const real = sniff(buf);
  if (!real) return { error: 'فایل انتخاب‌شده یک عکس معتبر نیست.' };

  let out: Buffer;
  try {
    out = await optimizeImage(buf, dir);
  } catch {
    return { error: 'خواندن عکس ممکن نشد. فایل را دوباره ذخیره یا فایل دیگری انتخاب کنید.' };
  }

  const name = `${dir}_${crypto.randomBytes(8).toString('hex')}.webp`;
  const folder = path.join(UPLOAD_ROOT, dir);
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, name), out);
  return { name };
}

export async function deleteUpload(dir: UploadDir, name: string | null | undefined) {
  if (!name || name !== path.basename(name)) return;
  try {
    await fs.unlink(path.join(UPLOAD_ROOT, dir, name));
  } catch {
    /* already gone */
  }
}

export function uploadUrl(dir: UploadDir, name: string | null | undefined): string | null {
  return name ? `/uploads/${dir}/${encodeURIComponent(name)}` : null;
}
