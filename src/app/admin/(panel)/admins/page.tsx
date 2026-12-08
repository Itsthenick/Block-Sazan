import AdminHeader from '@/components/admin/AdminHeader';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import Field, { Card, Empty } from '@/components/admin/Field';
import { Icons } from '@/components/admin/icons';
import { getAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { toFa } from '@/lib/format';
import { jalaliFromDb } from '@/lib/jalali';
import { addAdmin, changePassword, deleteAdmin } from '../../actions/admins';

export const metadata = { title: 'مدیران' };

export default async function AdminsPage() {
  const me = await getAdmin();
  const admins = db.prepare('SELECT id, username, created_at FROM admins ORDER BY id DESC').all() as {
    id: number;
    username: string;
    created_at: string;
  }[];

  return (
    <>
      <AdminHeader title="مدیران" subtitle="کسانی که می‌توانند وارد این پنل شوند." />

      <div className="a-two">
        <div>
          <Card title="افزودن مدیر">
            <ActionForm action={addAdmin} resetOnSuccess>
              <div className="a-stack">
                <Field label="نام کاربری" htmlFor="username" hint="دست‌کم ۳ حرف">
                  <input type="text" id="username" name="username" minLength={3} required autoComplete="off" dir="ltr" />
                </Field>
                <Field label="رمز عبور" htmlFor="password" hint="دست‌کم ۶ کاراکتر">
                  <input type="password" id="password" name="password" minLength={6} required autoComplete="new-password" dir="ltr" />
                </Field>
                <Field label="تکرار رمز عبور" htmlFor="password_confirm">
                  <input type="password" id="password_confirm" name="password_confirm" minLength={6} required autoComplete="new-password" dir="ltr" />
                </Field>
              </div>
              <div className="a-form-actions">
                <button type="submit" className="a-btn primary btn">
                  افزودن مدیر
                </button>
              </div>
            </ActionForm>
          </Card>

          <Card title="تغییر رمز عبور من">
            <ActionForm action={changePassword} resetOnSuccess>
              <div className="a-stack">
                <Field label="رمز فعلی" htmlFor="current_password">
                  <input type="password" id="current_password" name="current_password" required autoComplete="current-password" dir="ltr" />
                </Field>
                <Field label="رمز جدید" htmlFor="new_password">
                  <input type="password" id="new_password" name="new_password" minLength={6} required autoComplete="new-password" dir="ltr" />
                </Field>
                <Field label="تکرار رمز جدید" htmlFor="new_password_confirm">
                  <input type="password" id="new_password_confirm" name="new_password_confirm" minLength={6} required autoComplete="new-password" dir="ltr" />
                </Field>
              </div>
              <div className="a-form-actions">
                <button type="submit" className="a-btn primary btn">
                  تغییر رمز
                </button>
              </div>
            </ActionForm>
          </Card>
        </div>

        <section className="a-card flush">
          <div className="a-count">{toFa(admins.length)} مدیر</div>
          {admins.length > 0 ? (
            <table className="a-table">
              <thead>
                <tr>
                  <th>نام کاربری</th>
                  <th>تاریخ ایجاد</th>
                  <th className="end">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.username}</strong> {a.id === me?.id && <span className="a-badge you">حساب فعلی</span>}
                    </td>
                    <td className="num">{toFa(jalaliFromDb(a.created_at))}</td>
                    <td className="end">
                      <ConfirmForm action={deleteAdmin.bind(null, a.id)} title="حذف مدیر" message={`«${a.username}» دیگر نمی‌تواند وارد پنل شود.`}>
                        <button
                          type="submit"
                          className="a-icon-btn danger delete-btn"
                          disabled={a.id === me?.id || admins.length <= 1}
                          aria-label={`حذف ${a.username}`}
                          title={a.id === me?.id ? 'حساب فعلی را نمی‌توان حذف کرد' : undefined}
                        >
                          <Icons.trash />
                        </button>
                      </ConfirmForm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Empty title="مدیری ثبت نشده است" />
          )}
        </section>
      </div>
    </>
  );
}
