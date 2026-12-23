
import { redirect } from 'next/navigation';
import { getAdminUser } from '@/lib/admin-auth';
import { signInAdmin } from '../actions';

export const metadata = {
  title: 'Admin Login | ElectroDeem',
  robots: { index: false, follow: false },
};

export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getAdminUser()) {
    redirect('/admin');
  }

  const { error } = await searchParams;

  return (
    <main className="admin-auth" dir="rtl">
      <section className="admin-auth-card">
        <span className="admin-auth-brand">ED</span>

        <p className="eyebrow">ELECTRODEEM · PRIVATE AREA</p>

        <h1>تسجيل دخول الإدارة</h1>

        <p>أهلاً بك في لوحة إدارة ElectroDeem.</p>

        {error === 'invalid' && (
          <p className="admin-auth-error">
            البريد الإلكتروني أو كلمة المرور غير صحيحة.
          </p>
        )}

        <form action={signInAdmin}>
          <label>
            البريد الإلكتروني
            <input
              name="email"
              type="email"
              autoComplete="username"
              required
            />
          </label>

          <label>
            كلمة المرور
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          <button type="submit">
            تسجيل الدخول
          </button>
        </form>

        <a href="/ar">العودة إلى الموقع</a>
      </section>
    </main>
  );
}
