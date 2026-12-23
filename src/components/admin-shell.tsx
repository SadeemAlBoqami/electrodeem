'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ClipboardList, Mail, LogOut, Menu, X } from 'lucide-react';
import { BrandMark } from './brand';

const navigation = [
  { href:'/admin', label:'لوحة التحكم', icon:LayoutDashboard },
  { href:'/admin/requests', label:'طلبات المشاريع', icon:ClipboardList },
  { href:'/admin/messages', label:'رسائل العملاء', icon:Mail }
];
export type AdminFormAction = (formData:FormData) => void | Promise<void>;

export function AdminShell({children, logoutAction}: {children:ReactNode; logoutAction:AdminFormAction}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event:KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown',close);
    return () => window.removeEventListener('keydown',close);
  }, [open]);
  if (pathname === '/admin/login') return <>{children}</>;
  return <div className="ed-admin-shell">
    <div className="ed-admin-mobilebar">
      <button type="button" className="ed-admin-icon-button" aria-label="فتح القائمة" aria-expanded={open} aria-controls="ed-admin-sidebar" onClick={() => setOpen(true)}><Menu size={21}/></button>
      <span>ElectroDeem</span>
    </div>
    {open && <button className="ed-admin-backdrop" type="button" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}/>}
    <aside id="ed-admin-sidebar" className={`ed-admin-sidebar${open ? ' is-open' : ''}`}>
      <div className="ed-admin-sidebar-brand">
        <span className="ed-admin-brand-mark"><BrandMark/></span>
        <div><strong dir="ltr">ElectroDeem</strong><span>نظام الإدارة</span></div>
        <button type="button" className="ed-admin-close ed-admin-icon-button" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}><X size={20}/></button>
      </div>
      <div className="ed-admin-nav-label">مساحة العمل</div>
      <nav className="ed-admin-nav" aria-label="التنقل الإداري">
        {navigation.map(({href,label,icon:Icon}) => {
          const active = href === '/admin' ? pathname === href : pathname === href || pathname.startsWith(href + '/');
          return <Link key={href} href={href} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}><Icon size={20} strokeWidth={1.7}/><span>{label}</span></Link>;
        })}
      </nav>
      <form action={logoutAction} className="ed-admin-sidebar-footer">
        <button type="submit"><LogOut size={19} strokeWidth={1.7}/>تسجيل الخروج</button>
      </form>
    </aside>
    <div className="ed-admin-workspace">{children}</div>
  </div>;
}
