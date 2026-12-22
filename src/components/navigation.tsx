'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { getCopy, type Language } from '@/lib/content';
import { BrandMark } from './brand';

export function Navigation({ lang }: {lang: Language}) {
  const t = getCopy(lang);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = [['', t.home], ['/services', t.services], ['/projects', t.projects], ['/about', t.about], ['/contact', t.contact]];
  const other = lang === 'en' ? 'ar' : 'en';
  const translated = path.replace(/^\/(en|ar)(?=\/|$)/, '/' + other);
  return <header className="site-header">
    <div className="nav-shell">
      <Link className="brand" href={`/${lang}`} onClick={() => setOpen(false)}><BrandMark /><span>ElectroDeem</span></Link>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'}>
        {links.map(([suffix, label]) => <Link key={suffix} className={path === `/${lang}${suffix}` ? 'active' : ''} href={`/${lang}${suffix}`} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="mobile-start" href={`/${lang}/inquiry`} onClick={() => setOpen(false)}>{t.start}</Link>
      </nav>
      <div className="nav-actions">
        <Link href={translated} className="language-switch" onClick={() => { document.cookie = `electrodeem-language=${other}; path=/; max-age=31536000`; setOpen(false); }} aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}>{lang === 'en' ? 'العربية' : 'EN'}</Link>
        <Link className="button button-dark nav-cta" href={`/${lang}/inquiry`}>{t.start}<ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" aria-label={t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
