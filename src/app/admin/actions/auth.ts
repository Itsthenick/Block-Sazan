'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { createSession, destroySession } from '@/lib/auth';
import { str, type FormState } from '@/lib/form';

// Very small in-memory brute-force guard: 5 failures / 10 min per username.
const attempts = new Map<string, { count: number; first: number }>();
const WINDOW = 10 * 60 * 1000;

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const username = str(fd, 'username');
  const password = String(fd.get('password') ?? '');
  const key = username.toLowerCase();

  const rec = attempts.get(key);
  if (rec && Date.now() - rec.first < WINDOW && rec.count >= 5) {
    return { error: 'تعداد تلاش‌های ناموفق زیاد بود. چند دقیقه بعد دوباره تلاش کنید.' };
  }

  const admin = db.prepare('SELECT id, username, password FROM admins WHERE username = ?').get(username) as
    | { id: number; username: string; password: string }
    | undefined;

  // compare even when the user doesn't exist to keep timing similar
  const hash = admin?.password ?? '$2b$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidi';
  const ok = await bcrypt.compare(password, hash);

  if (!admin || !ok) {
    const fresh = !rec || Date.now() - rec.first >= WINDOW;
    attempts.set(key, { count: fresh ? 1 : rec.count + 1, first: fresh ? Date.now() : rec.first });
    return { error: 'نام کاربری یا رمز عبور اشتباه است' };
  }

  attempts.delete(key);
  await createSession(admin);
  redirect('/admin');
}

export async function logoutAction() {
  await destroySession();
  redirect('/admin/login');
}
