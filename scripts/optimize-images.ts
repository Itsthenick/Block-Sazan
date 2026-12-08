/* npm run images:optimize — shrinks every image already in the uploads folder (WebP, resized)
   and updates the database to the new file names. Safe to re-run. */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { db } from '../src/lib/db';
import { optimizeImage, UPLOAD_ROOT, type UploadDir } from '../src/lib/uploads';

const COLUMNS: { dir: UploadDir; table: string; column: string; where?: string }[] = [
  { dir: 'products', table: 'products', column: 'main_image' },
  { dir: 'products', table: 'product_images', column: 'image_name' },
  { dir: 'homepage', table: 'homepage_sections', column: 'image' },
  { dir: 'logo', table: 'site_settings', column: 'logo' },
  { dir: 'hero', table: 'site_settings', column: 'hero_image' },
  { dir: 'location', table: 'site_settings', column: 'location_image' },
  { dir: 'about', table: 'site_settings', column: 'about_image' },
];

const kb = (n: number) => `${Math.round(n / 1024)}KB`;

async function main() {
  let before = 0;
  let after = 0;
  const done = new Map<string, string>(); // dir/old -> new (an image can be referenced twice)

  for (const { dir, table, column } of COLUMNS) {
    const rows = db.prepare(`SELECT DISTINCT ${column} AS v FROM ${table} WHERE ${column} IS NOT NULL AND ${column} != ''`).all() as { v: string }[];
    for (const { v: old } of rows) {
      if (old !== path.basename(old)) continue;
      const key = `${dir}/${old}`;
      const file = path.join(UPLOAD_ROOT, dir, old);
      let buf: Buffer;
      try {
        buf = await fs.readFile(file);
      } catch {
        console.log(`skip  ${key} (file missing)`);
        continue;
      }
      let name = done.get(key);
      if (!name) {
        const out = await optimizeImage(buf, dir);
        if (old.endsWith('.webp') && out.length >= buf.length * 0.95) {
          console.log(`keep  ${key} (${kb(buf.length)}, already small)`);
          continue;
        }
        name = `${dir}_${crypto.randomBytes(8).toString('hex')}.webp`;
        await fs.writeFile(path.join(UPLOAD_ROOT, dir, name), out);
        done.set(key, name);
        before += buf.length;
        after += out.length;
        console.log(`ok    ${key}  ${kb(buf.length)} -> ${kb(out.length)}`);
      }
      db.prepare(`UPDATE ${table} SET ${column} = ? WHERE ${column} = ?`).run(name, old);
    }
  }

  // remove originals that no longer have any reference
  for (const key of done.keys()) {
    const [dir, old] = key.split('/');
    const used = COLUMNS.some(
      (c) => c.dir === dir && (db.prepare(`SELECT 1 FROM ${c.table} WHERE ${c.column} = ? LIMIT 1`).get(old) as unknown),
    );
    if (!used) await fs.unlink(path.join(UPLOAD_ROOT, dir, old)).catch(() => {});
  }
  console.log(`\nDone. ${kb(before)} -> ${kb(after)}`);
}

main();
