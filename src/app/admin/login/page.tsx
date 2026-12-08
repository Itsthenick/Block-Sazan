import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import ActionForm from '@/components/admin/ActionForm';
import Field from '@/components/admin/Field';
import { loginAction } from '../actions/auth';

export const metadata = { title: 'ورود مدیر' };

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');

  return (
    <div className="a-login">
      <div className="a-login-art" aria-hidden="true">
        <div className="a-brand">
          <span className="a-brand-mark" />
          <div>
            <strong>بلوک سازان</strong>
            <span>پنل مدیریت</span>
          </div>
        </div>
        <div>
          <h2>محصولات و محتوای سایت، یک‌جا و مرتب.</h2>
          <p>محصول اضافه کنید، عکس‌ها را عوض کنید و متن صفحه‌ها را ویرایش کنید؛ تغییرات بلافاصله در سایت دیده می‌شود.</p>
        </div>
      </div>

      <div className="a-login-form">
        <div className="a-login-card">
          <h1>ورود به پنل</h1>
          <p>نام کاربری و رمز عبور خود را وارد کنید.</p>
          <ActionForm action={loginAction}>
            <Field label="نام کاربری" htmlFor="username">
              <input id="username" type="text" name="username" required autoComplete="username" autoFocus dir="ltr" />
            </Field>
            <Field label="رمز عبور" htmlFor="password">
              <input id="password" type="password" name="password" required autoComplete="current-password" dir="ltr" />
            </Field>
            <button type="submit" className="a-btn primary">
              ورود
            </button>
          </ActionForm>
          <Link href="/" className="a-login-home">
            بازگشت به سایت
          </Link>
        </div>
      </div>
    </div>
  );
}
