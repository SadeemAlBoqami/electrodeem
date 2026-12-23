import { CalendarDays, LogOut, UserRound, Check, Clock3, Circle, type LucideIcon } from 'lucide-react';
import type { AdminFormAction } from './admin-shell';

export function AdminPageHeader({title, description, account, logoutAction}: {
  title:string; description:string; account?:string; logoutAction?:AdminFormAction;
}) {
  const today = new Intl.DateTimeFormat('ar-SA', {dateStyle:'full', calendar:'gregory', timeZone:'Asia/Riyadh'}).format(new Date());
  return <header className="ed-admin-page-header">
    <div><div className="ed-admin-kicker">ElectroDeem · إدارة الأعمال</div><h1>{title}</h1><p>{description}</p></div>
    <div className="ed-admin-header-meta">
      <span className="ed-admin-date"><CalendarDays size={16}/>{today}</span>
      {account && <span className="ed-admin-account"><UserRound size={17}/><span dir="ltr">{account}</span></span>}
      {logoutAction && <form action={logoutAction}><button className="ed-admin-button-secondary" type="submit"><LogOut size={16}/>تسجيل الخروج</button></form>}
    </div>
  </header>;
}
export function AdminStatCard({label, value, icon:Icon}: {label:string; value:number; icon:LucideIcon}) {
  return <article className="ed-admin-stat">
    <span className="ed-admin-stat-icon"><Icon size={21} strokeWidth={1.7}/></span>
    <div><span className="ed-admin-stat-label">{label}</span><strong>{value.toLocaleString('ar-SA')}</strong></div>
  </article>;
}
export const adminStatusNames:Record<string,string> = {
  New:'جديد', Pending:'قيد المراجعة', InProgress:'قيد التنفيذ', Completed:'مكتمل',
  Cancelled:'ملغي', Approved:'معتمد', Rejected:'مرفوض', 'Under Review':'قيد المراجعة',
  'Awaiting Client':'بانتظار العميل', 'Proposal Sent':'أُرسل العرض', Accepted:'مقبول',
  Declined:'مرفوض', 'Converted to Project':'تحوّل إلى مشروع'
};
export function AdminStatusBadge({status}: {status?:string|null}) {
  const state = status || '';
  const tone = ['Completed','Approved','Accepted','Converted to Project'].includes(state) ? 'positive'
    : ['Pending','InProgress','Under Review','Awaiting Client','Proposal Sent'].includes(state) ? 'pending'
    : ['Cancelled','Rejected','Declined'].includes(state) ? 'muted' : 'new';
  const Icon = tone === 'positive' ? Check : tone === 'pending' ? Clock3 : Circle;
  return <span className={`ed-admin-badge ${tone}`}><Icon size={12}/>{adminStatusNames[state] || state || 'غير محدد'}</span>;
}
export function adminDate(value:string|Date|null|undefined) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('ar-SA', {
    year:'numeric', month:'short', day:'numeric', calendar:'gregory', timeZone:'Asia/Riyadh'
  }).format(date);
}
