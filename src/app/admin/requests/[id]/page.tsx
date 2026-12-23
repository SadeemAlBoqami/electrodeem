
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AdminPageHeader, AdminStatusBadge, adminDate } from '@/components/admin-ui';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin-auth';
import { getRequest } from '@/lib/admin-data';
import { updateRequestAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function RequestDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const query = await searchParams;
  const data = await getRequest(id);

  if (!data.request) notFound();

  const request = data.request as Record<string, any>;

  const details = [
    ['العميل', request.FullName],
    ['البريد الإلكتروني', request.Email],
    ['رقم الجوال', request.Phone],
    ['الخدمة', request.ServiceNameAr || request.ServiceNameEn],
    ['وصف المشروع', request.Description],
    ['المشكلة', request.Problem],
    ['المخرجات المتوقعة', request.ExpectedDeliverables],
    ['الأنظمة الحالية', request.ExistingSystems],
    ['الميزانية', request.BudgetRange],
    ['المدة المتوقعة', request.Timeline],
  ];

  return (
    <main className="ed-admin-page">
      <Link href="/admin/requests" className="ed-admin-back"><ArrowRight size={16}/>العودة إلى الطلبات</Link>
      <AdminPageHeader title={request.Title || 'تفاصيل الطلب'} description={request.Reference || 'تفاصيل طلب المشروع'}/>
      {query.saved === '1' && <p className="ed-admin-success" role="status">تم حفظ تحديثات الطلب بنجاح.</p>}
      <div className="ed-admin-detail-grid">
        <div className="ed-admin-stack">
          <section className="ed-admin-panel">
            <div className="ed-admin-panel-heading"><div><h2>تفاصيل الطلب</h2><p>بيانات العميل والمشروع</p></div><AdminStatusBadge status={request.Status}/></div>
            <dl className="ed-admin-details">{details.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value ?? '—'}</dd></div>)}</dl>
          </section>
          <section className="ed-admin-panel">
            <div className="ed-admin-panel-heading"><div><h2>سجل الملاحظات</h2><p>الملاحظات الداخلية للطلب</p></div></div>
            {data.notes.length ? <div className="ed-admin-records">{data.notes.map(note => <article className="ed-admin-note" key={note.Id}>
              <p>{note.Body}</p><time>{adminDate(note.CreatedAt)}</time>
            </article>)}</div> : <p className="ed-admin-empty">لا توجد ملاحظات حتى الآن.</p>}
          </section>
          <section className="ed-admin-panel">
            <div className="ed-admin-panel-heading"><div><h2>المرفقات</h2><p>ملفات الطلب المسجلة</p></div></div>
            {data.attachments.length ? <div className="ed-admin-records">{data.attachments.map(file => <div className="ed-admin-record" key={file.Id}>
              <strong>{file.OriginalName}</strong><span>{file.ContentType}</span>
            </div>)}</div> : <p className="ed-admin-empty">لا توجد مرفقات.</p>}
          </section>
        </div>
        <section className="ed-admin-panel ed-admin-update">
          <div className="ed-admin-panel-heading"><div><h2>تحديث الطلب</h2><p>الحالة والمتابعة</p></div></div>
          <form action={updateRequestAction} className="ed-admin-form">
            <input type="hidden" name="id" value={id}/>
            <label className="field">الحالة<select name="status" defaultValue={request.Status}>
              <option value="New">جديد</option><option value="Under Review">قيد المراجعة</option>
              <option value="Awaiting Client">بانتظار العميل</option><option value="Proposal Sent">أُرسل العرض</option>
              <option value="Accepted">مقبول</option><option value="Declined">مرفوض</option>
              <option value="Converted to Project">تحوّل إلى مشروع</option>
            </select></label>
            <label className="field">تاريخ المتابعة<input type="date" name="followUp" defaultValue={request.FollowUpAt ? new Date(request.FollowUpAt).toISOString().slice(0,10) : ''}/></label>
            <label className="field">ملاحظة داخلية جديدة<textarea name="note" rows={5}/></label>
            <button className="ed-admin-button" type="submit">حفظ التغييرات</button>
          </form>
        </section>
      </div>
    </main>
  );
}
