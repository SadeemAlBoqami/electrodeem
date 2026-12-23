
import Link from 'next/link';
import { Search, Phone } from 'lucide-react';
import { AdminPageHeader, AdminStatusBadge, adminDate } from '@/components/admin-ui';
import { requireAdmin } from '@/lib/admin-auth';
import { listContactMessages } from '@/lib/admin-data';

export const dynamic = 'force-dynamic';

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const search = (params.search || '').trim().toLowerCase();

  const allMessages = await listContactMessages();

  const messages = allMessages.filter((message) => {
    const searchable = [
      message.Name,
      message.Phone,
      message.RequestType,
      message.Message,
    ]
      .map((value) => String(value ?? '').toLowerCase())
      .join(' ');

    return searchable.includes(search);
  });

  const dateFormat = (value: string | Date | null) => {
    if (!value) return '—';

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? '—'
      : date.toLocaleDateString('ar-SA');
  };

  return (
    <main className="ed-admin-page">
      <AdminPageHeader title="رسائل العملاء" description="راجعي استفسارات العملاء وشكاواهم ورسائل التواصل."/>
      <section className="ed-admin-panel">
        <form className="ed-admin-filters" action="/admin/messages">
          <label className="ed-admin-search"><Search size={18}/><input name="search" aria-label="البحث في الرسائل"
            placeholder="ابحثي بالاسم أو الجوال أو نص الرسالة" defaultValue={params.search || ''}/></label>
          <button className="ed-admin-button" type="submit">بحث</button>
          {search && <Link href="/admin/messages" className="ed-admin-text-link">إعادة تعيين</Link>}
        </form>
        <div className="ed-admin-panel-heading"><div><h2>جميع الرسائل</h2><p>رسائل التواصل الواردة</p></div>
          <span className="ed-admin-count">{messages.length.toLocaleString('ar-SA')} رسالة</span></div>
        {messages.length ? <div className="ed-admin-message-grid">{messages.map(message => <article className="ed-admin-message" key={String(message.Id)}>
          <div className="ed-admin-message-top"><div><strong>{message.Name || 'بدون اسم'}</strong>
            <span className="ed-admin-message-phone" dir="ltr"><Phone size={14}/>{message.Phone || '—'}</span></div>
            <AdminStatusBadge status={message.Status}/></div>
          <p>{message.Message || 'لا يوجد محتوى'}</p>
          <div className="ed-admin-message-footer"><span>{message.RequestType || 'عام'}</span><time>{adminDate(message.CreatedAt)}</time></div>
        </article>)}</div> : <p className="ed-admin-empty">لا توجد رسائل مطابقة للبحث.</p>}
      </section>
    </main>
  );
}
