
import Link from 'next/link';
import { Search } from 'lucide-react';
import { AdminPageHeader, AdminStatusBadge, adminDate } from '@/components/admin-ui';
import { requireAdmin } from '@/lib/admin-auth';
import { listRequests } from '@/lib/admin-data';

export const dynamic = 'force-dynamic';

export default async function RequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string }>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const requests = await listRequests(
    params.search || '',
    params.status || ''
  );

  const statusNames: Record<string, string> = {
    New: 'جديد',
    'Under Review': 'قيد المراجعة',
    'Awaiting Client': 'بانتظار العميل',
    'Proposal Sent': 'أُرسل العرض',
    Accepted: 'مقبول',
    Declined: 'مرفوض',
    'Converted to Project': 'تحوّل إلى مشروع',
  };

  return (
    <main className="ed-admin-page">
      <AdminPageHeader title="طلبات المشاريع" description="ابحثي في الطلبات وتابعي حالاتها وتفاصيلها."/>
      <section className="ed-admin-panel">
        <form className="ed-admin-filters" action="/admin/requests">
          <label className="ed-admin-search"><Search size={18}/><input name="search" aria-label="البحث في الطلبات"
            placeholder="ابحثي بالعميل أو رقم الطلب أو العنوان" defaultValue={params.search}/></label>
          <select name="status" aria-label="حالة الطلب" defaultValue={params.status || ''}>
            <option value="">جميع الحالات</option>
            {Object.entries(statusNames).map(([value,label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <button className="ed-admin-button" type="submit">بحث</button>
          {(params.search || params.status) && <Link href="/admin/requests" className="ed-admin-text-link">إعادة تعيين</Link>}
        </form>
        <div className="ed-admin-panel-heading"><div><h2>جميع الطلبات</h2><p>الطلبات المطابقة للبحث</p></div><span className="ed-admin-count">{requests.length.toLocaleString('ar-SA')} طلب</span></div>
        {requests.length ? <div className="ed-admin-table-wrap"><table className="ed-admin-table">
          <thead><tr><th>رقم الطلب</th><th>العنوان</th><th>العميل</th><th>الحالة</th><th>التاريخ</th></tr></thead>
          <tbody>{requests.map(record => <tr key={record.Id}>
            <td data-label="رقم الطلب"><span className="ed-admin-reference">{record.Reference}</span></td>
            <td data-label="العنوان"><Link className="ed-admin-text-link" href={`/admin/requests/${record.Id}`}>{record.Title || 'طلب بدون عنوان'}</Link></td>
            <td data-label="العميل">{record.ClientName || '—'}</td>
            <td data-label="الحالة"><AdminStatusBadge status={record.Status}/></td>
            <td data-label="التاريخ">{adminDate(record.CreatedAt)}</td>
          </tr>)}</tbody>
        </table></div> : <p className="ed-admin-empty">لا توجد طلبات مطابقة.</p>}
      </section>
    </main>
  );
}
