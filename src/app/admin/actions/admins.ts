'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { str, type FormState } from '@/lib/form';

export async function addAdmin(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const username = str(fd, 'username');
  const password = String(fd.get('password') ?? '');
  const confirm = String(fd.get('password_confirm') ?? '');

  if (!username || !password || !confirm) return { error: 'لطفاً همه فیلدها را کامل کنید.' };
  if (username.length < 3) return { error: 'نام کاربری باید حداقل ۳ کاراکتر باشد.' };
  if (password.length < 6) return { error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' };
  if (password !== confirm) return { error: 'رمز عبور و تکرار آن یکسان نیستند.' };
  if (db.prepare('SELECT 1 FROM admins WHERE username = ?').get(username)) {
    return { error: 'این نام کاربری قبلاً ثبت شده است.' };
  }

  db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run(username, await bcrypt.hash(password, 10));
  revalidatePath('/admin/admins');
  return { success: 'مدیر جدید با موفقیت اضافه شد.' };
}

export async function deleteAdmin(id: number, _fd?: FormData) {
  const me = await requireAdmin();
  const count = (db.prepare('SELECT COUNT(*) AS c FROM admins').get() as { c: number }).c;
  if (id !== me.id && count > 1) {
    db.prepare('DELETE FROM admins WHERE id = ?').run(id);
  }
  revalidatePath('/admin/admins');
  redirect('/admin/admins');
}

export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  const current = String(fd.get('current_password') ?? '');
  const next = String(fd.get('new_password') ?? '');
  const confirm = String(fd.get('new_password_confirm') ?? '');

  const row = db.prepare('SELECT password FROM admins WHERE id = ?').get(me.id) as { password: string } | undefined;
  if (!row || !(await bcrypt.compare(current, row.password))) return { error: 'رمز فعلی اشتباه است.' };
  if (next.length < 6) return { error: 'رمز جدید باید حداقل ۶ کاراکتر باشد.' };
  if (next !== confirm) return { error: 'رمز جدید و تکرار آن یکسان نیستند.' };

  db.prepare('UPDATE admins SET password = ? WHERE id = ?').run(await bcrypt.hash(next, 10), me.id);
  return { success: 'رمز عبور تغییر کرد.' };
}
