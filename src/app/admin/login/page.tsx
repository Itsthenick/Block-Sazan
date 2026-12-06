import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import ActionForm from '@/components/admin/ActionForm';
import { loginAction } from '../actions/auth';

export const metadata = { title: 'ورود مدیر' };

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');

  return (
    <div className="login-card">
      <h1>ورود مدیر</h1>
      <ActionForm action={loginAction}>
        <div className="input-group">
          <input type="text" name="username" placeholder="نام کاربری" required autoComplete="username" autoFocus />
        </div>
        <div className="input-group">
          <input type="password" name="password" placeholder="رمز عبور" required autoComplete="current-password" />
        </div>
        <button type="submit" className="btn">
          ورود به پنل مدیریت
        </button>
      </ActionForm>
    </div>
  );
}
