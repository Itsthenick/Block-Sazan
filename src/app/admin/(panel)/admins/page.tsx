import Link from 'next/link';
import '@/styles/admin-admins.css';
import ActionForm from '@/components/admin/ActionForm';
import ConfirmForm from '@/components/admin/ConfirmForm';
import { getAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { addAdmin, changePassword, deleteAdmin } from '../../actions/admins';

export const metadata = { title: 'مدیریت مدیران' };

export default async function AdminsPage() {
  const me = await getAdmin();
  const admins = db.prepare('SELECT id, username, created_at FROM admins ORDER BY id DESC').all() as {
    id: number;
    username: string;
    created_at: string;
  }[];

  return (
    <div className="page-admins">
      <div className="container">
        <div className="page-header">
          <div>
            <h2>مدیریت مدیران</h2>
            <p>افزودن و حذف حساب‌های مدیر پنل</p>
          </div>
          <Link href="/admin" className="back-btn">
            بازگشت به داشبورد
          </Link>
        </div>

        <div className="admins-layout">
          <div>
            <div className="panel-box">
              <h3>افزودن مدیر جدید</h3>
              <ActionForm action={addAdmin} resetOnSuccess>
                <div className="form-group">
                  <label htmlFor="username">نام کاربری</label>
                  <input type="text" id="username" name="username" minLength={3} required autoComplete="off" />
                </div>
                <div className="form-group">
                  <label htmlFor="password">رمز عبور</label>
                  <input type="password" id="password" name="password" minLength={6} required autoComplete="new-password" />
                </div>
                <div className="form-group">
                  <label htmlFor="password_confirm">تکرار رمز عبور</label>
                  <input type="password" id="password_confirm" name="password_confirm" minLength={6} required autoComplete="new-password" />
                </div>
                <button type="submit" className="submit-btn">
                  افزودن مدیر
                </button>
              </ActionForm>
            </div>

            <div className="panel-box" style={{ marginTop: 20 }}>
              <h3>تغییر رمز عبور من</h3>
              <ActionForm action={changePassword} resetOnSuccess>
                <div className="form-group">
                  <label htmlFor="current_password">رمز فعلی</label>
                  <input type="password" id="current_password" name="current_password" required autoComplete="current-password" />
                </div>
                <div className="form-group">
                  <label htmlFor="new_password">رمز جدید</label>
                  <input type="password" id="new_password" name="new_password" minLength={6} required autoComplete="new-password" />
                </div>
                <div className="form-group">
                  <label htmlFor="new_password_confirm">تکرار رمز جدید</label>
                  <input type="password" id="new_password_confirm" name="new_password_confirm" minLength={6} required autoComplete="new-password" />
                </div>
                <button type="submit" className="submit-btn">
                  تغییر رمز
                </button>
              </ActionForm>
            </div>
          </div>

          <div className="panel-box">
            <h3>فهرست مدیران</h3>
            <div className="table-wrapper">
              {admins.length > 0 ? (
                <table className="admins-table">
                  <thead>
                    <tr>
                      <th>نام کاربری</th>
                      <th>تاریخ ایجاد</th>
                      <th>عملیات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map((a) => (
                      <tr key={a.id}>
                        <td>
                          {a.username}
                          {a.id === me?.id && <span className="current-admin">حساب فعلی</span>}
                        </td>
                        <td>{a.created_at}</td>
                        <td>
                          <ConfirmForm action={deleteAdmin.bind(null, a.id)} message="این مدیر حذف شود؟">
                            <button type="submit" className="delete-btn" disabled={a.id === me?.id || admins.length <= 1}>
                              حذف
                            </button>
                          </ConfirmForm>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state">مدیری ثبت نشده است.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
