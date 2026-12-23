import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy, isLanguage, localized, services } from '@/lib/content';
import { InquiryBanner } from '@/components/home';
import { serviceIcon } from '@/components/cards';
import { getPublicContent } from '@/lib/public-content';
import { ProjectFilter } from '@/components/project-filter';
import { InquiryForm } from '@/components/inquiry-form';
import { ContactForm } from '@/components/contact-form';
import { BrandMark } from '@/components/brand';
import { companyLinkedInUrl } from '@/lib/brand-links';
import { AdminPreview } from '@/components/admin-preview';

export default async function ContentPage({params, searchParams}: {
  params: Promise<{lang: string, page: string}>,
  searchParams: Promise<{service?: string}>
}) {
  const {lang, page} = await params;
  if (!isLanguage(lang)) notFound();
  const t = getCopy(lang);
  if (page === 'admin-preview') return <AdminPreview lang={lang}/>;
  const heading = (label: string, title: string, description?: string) => <div className="page-heading">
    <div className="eyebrow"><span className="eyebrow-line"/>{label}</div><h1>{title}</h1>{description && <p>{description}</p>}
  </div>;
  if (page === 'services') {
    const {services:items} = await getPublicContent();
    return <>
    <div className="container page-content">{heading(t.services, t.serviceTitle, t.serviceIntro)}
      <div className="service-details">{items.map((s, i) => {
        const Icon = serviceIcon(s.id);
        return <section className="service-detail" id={s.id} key={s.id}>
          <div className="detail-intro"><span className="service-icon"><Icon size={26}/></span><div className="small-label">0{i+1}</div><h2>{s[lang]}</h2><p>{localized(s.description, lang)}</p></div>
          <div><h3>{t.problems}</h3><p>{localized(s.problem, lang)}</p><h3>{t.deliverables}</h3><ul>{s.outputs[lang === 'ar' ? 1 : 0].map(o => <li key={o}>{o}</li>)}</ul></div>
          <div><h3>{t.technologies}</h3><div className="tags">{s.tech.map(x => <span key={x}>{x}</span>)}</div>
            <Link className="text-link" href={`/${lang}/inquiry?service=${s.id}`}>{t.start}<ArrowUpRight size={17}/></Link></div>
        </section>;
      })}</div>
    </div><InquiryBanner lang={lang}/>
  </>;
  }
  if (page === 'projects') {
    const {services:serviceItems, projects:items} = await getPublicContent();
    return <><div className="container page-content">{heading(t.workLabel, t.workTitle)}<ProjectFilter lang={lang} items={items} serviceItems={serviceItems}/></div><InquiryBanner lang={lang}/></>;
  }
  if (page === 'about') return <><div className="container page-content identity-page">{heading(t.brandLabel, t.aboutTitle, t.aboutText)}
    <div className="identity-intro"><div className="founder-mark"><BrandMark className="identity-mark"/></div><p>{t.brandText}</p></div>
    <div className="identity-grid">
      <section><h2>{t.visionLabel}</h2><p>{t.visionText}</p></section>
      <section><h2>{t.missionLabel}</h2><p>{t.missionText}</p></section>
    </div>
    <section className="identity-values"><h2>{t.valuesLabel}</h2><div className="tags">{t.values.map(value => <span key={value}>{value}</span>)}</div></section>
    </div><InquiryBanner lang={lang}/></>;
  if (page === 'contact') {
    const email = process.env.CONTACT_EMAIL;
    const linkedin = process.env.LINKEDIN_URL?.trim() || companyLinkedInUrl;
    const github = process.env.GITHUB_URL;
    return <div className="container page-content contact-page">{heading(t.contact, t.contactTitle, lang === 'ar' ? 'أرسل رسالتك وسنتمكن من متابعة طلبك.' : 'Send us a message about your request.')}
      <div className="contact-layout"><ContactForm lang={lang}/>
      {(email || linkedin || github) && <aside className="contact-links">
        {email && <a href={`mailto:${email}`}>{t.email}<ArrowUpRight size={18}/></a>}
        {linkedin && <a href={linkedin}>LinkedIn<ArrowUpRight size={18}/></a>}
        {github && <a href={github}>GitHub<ArrowUpRight size={18}/></a>}
      </aside>}</div></div>;
  }
  if (page === 'inquiry') {
    const {service} = await searchParams;
    const {services:serviceItems} = await getPublicContent();
    return <div className="container page-content inquiry-page">{heading(t.start, t.inquiry)}<InquiryForm lang={lang} initialService={service} serviceItems={serviceItems}/></div>;
  }
  notFound();
}
