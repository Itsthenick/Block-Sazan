import fs from 'node:fs/promises';
import path from 'node:path';
import { UPLOAD_ROOT } from '@/lib/uploads';

const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await ctx.params;
  const target = path.resolve(UPLOAD_ROOT, ...parts);

  // block path traversal
  if (!target.startsWith(path.resolve(UPLOAD_ROOT) + path.sep)) {
    return new Response('Not found', { status: 404 });
  }
  const type = TYPES[path.extname(target).toLowerCase()];
  if (!type) return new Response('Not found', { status: 404 });

  try {
    const data = await fs.readFile(target);
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
