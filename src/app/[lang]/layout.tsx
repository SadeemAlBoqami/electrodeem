import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isLanguage, getCopy } from '@/lib/content';
import { Navigation } from '@/components/navigation';
import { BrandMark } from '@/components/brand';
import { LinkedInLink } from '@/components/linkedin-link';
export default async function LanguageLayout({children, params}: {children: React.ReactNode, params: Promise<{lang: string}>}) {
  const {lang} = await params;
  if (!isLanguage(lang)) notFound();
  const t = getCopy(lang);
  return <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="site-wrap">
    <Navigation lang={lang} />
    <main>{children}</main>
    <footer className="site-footer"><div className="container footer-inner">
      <div><Link className="brand footer-brand" href={`/${lang}`}><BrandMark /><span>ElectroDeem</span></Link><p>{t.footer}</p></div>
      <div className="footer-links"><Link href={`/${lang}/services`}>{t.services}</Link><Link href={`/${lang}/projects`}>{t.projects}</Link><Link href={`/${lang}/contact`}>{t.contact}</Link><LinkedInLink lang={lang}/></div>
    </div></footer>
  </div>;
}
