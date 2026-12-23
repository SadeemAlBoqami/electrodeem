
import { AdminShell } from '@/components/admin-shell';
import { signOutAdmin } from './actions';
import './admin.css';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div dir="rtl" lang="ar" className="admin-root">
      <AdminShell logoutAction={signOutAdmin}>{children}</AdminShell>
    </div>
  );
}
