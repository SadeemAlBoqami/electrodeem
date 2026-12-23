
import Link from 'next/link';
import { ArrowLeft, ClipboardList, UsersRound, FileText, FolderKanban, FileSignature, Mail } from 'lucide-react';
import { AdminPageHeader, AdminStatCard, AdminStatusBadge, adminDate } from '@/components/admin-ui';
import { requireAdmin } from '@/lib/admin-auth';
import { signOutAdmin } from './actions';
import {
  listRequests,
  listClients,
  listProposals,
  listProjects,
  listContracts,
  listContactMessages,
} from '@/lib/admin-data';

export const dynamic = 'force-dynamic';
const statIcons = [ClipboardList, UsersRound, FileText, FolderKanban, FileSignature, Mail];

const dateFormat = (value: string | Date | null | undefined) => {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleDateString('ar-SA');
};

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    New: 'جديد',
    Pending: 'قيد المراجعة',
    InProgress: 'قيد التنفيذ',
    Completed: 'مكتمل',
    Cancelled: 'ملغي',
    Approved: 'معتمد',
    Rejected: 'مرفوض',
  };

  return labels[status] || status || '—';
};

export default async function AdminDashboard() {
  const user = await requireAdmin();

  let stats = [
    { label: 'طلبات المشاريع', value: 0, icon: '◫' },
    { label: 'العملاء', value: 0, icon: '♙' },
    { label: 'العروض', value: 0, icon: '▤' },
    { label: 'المشاريع', value: 0, icon: '▦' },
    { label: 'العقود', value: 0, icon: '▧' },
    { label: 'رسائل التواصل', value: 0, icon: '✉' },
  ];

  let recentRequests: Awaited<ReturnType<typeof listRequests>> = [];
  let recentMessages: Awaited<ReturnType<typeof listContactMessages>> = [];
  let error = false;

  try {
    const [
      requests,
      clients,
      proposals,
      projects,
      contracts,
      messages,
    ] = await Promise.all([
      listRequests(),
      listClients(),
      listProposals(),
      listProjects(),
      listContracts(),
      listContactMessages(),
    ]);

    stats = [
      { label: 'طلبات المشاريع', value: requests.length, icon: '◫' },
      { label: 'العملاء', value: clients.length, icon: '♙' },
      { label: 'العروض', value: proposals.length, icon: '▤' },
      { label: 'المشاريع', value: projects.length, icon: '▦' },
      { label: 'العقود', value: contracts.length, icon: '▧' },
      { label: 'رسائل التواصل', value: messages.length, icon: '✉' },
    ];

    recentRequests = requests.slice(0, 5);
    recentMessages = messages.slice(0, 5);
  } catch (e) {
    console.error('Admin dashboard data error:', e);
    error = true;
  }

  return (
    <main className="ed-admin-page">
      <AdminPageHeader title="لوحة التحكم" description="نظرة موجزة على نشاط ElectroDeem وطلبات العملاء."
        account={user.email} logoutAction={signOutAdmin}/>
      {error && <div className="ed-admin-alert" role="alert">تعذر تحميل بيانات لوحة التحكم. حاولي مجددًا لاحقًا.</div>}
      <section className="ed-admin-section">
        <div className="ed-admin-section-title"><div><h2>نظرة عامة</h2><p>إجماليات سجلات النظام</p></div></div>
        {!error && <div className="ed-admin-stats">
          {stats.map((item,index) => <AdminStatCard key={item.label} label={item.label} value={item.value} icon={statIcons[index]}/>)}
        </div>}
      </section>
      <div className="ed-admin-recent-grid">
        <section className="ed-admin-panel">
          <div className="ed-admin-panel-heading"><div><h2>أحدث طلبات المشاريع</h2><p>آخر الطلبات الواردة</p></div>
            <Link href="/admin/requests" className="ed-admin-text-link">عرض الكل <ArrowLeft size={16}/></Link>
          </div>
          {recentRequests.length ? <div className="ed-admin-records">{recentRequests.map(record =>
            <Link className="ed-admin-record" href={`/admin/requests/${record.Id}`} key={record.Id}>
              <div><strong>{record.Title || 'طلب بدون عنوان'}</strong><p>{record.ClientName || 'عميل غير محدد'} · {record.Reference}</p></div>
              <div className="ed-admin-record-meta"><AdminStatusBadge status={record.Status}/><time>{adminDate(record.CreatedAt)}</time></div>
            </Link>)}</div> : <p className="ed-admin-empty">لا توجد طلبات مشاريع حتى الآن.</p>}
        </section>
        <section className="ed-admin-panel">
          <div className="ed-admin-panel-heading"><div><h2>أحدث رسائل العملاء</h2><p>آخر رسائل التواصل</p></div>
            <Link href="/admin/messages" className="ed-admin-text-link">عرض الكل <ArrowLeft size={16}/></Link>
          </div>
          {recentMessages.length ? <div className="ed-admin-records">{recentMessages.map(record =>
            <div className="ed-admin-record" key={record.Id}>
              <div><strong>{record.Name || 'بدون اسم'}</strong><p>{record.Message}</p></div>
              <div className="ed-admin-record-meta"><AdminStatusBadge status={record.Status}/><time>{adminDate(record.CreatedAt)}</time></div>
            </div>)}</div> : <p className="ed-admin-empty">لا توجد رسائل واردة حتى الآن.</p>}
        </section>
      </div>
    </main>
  );
}
