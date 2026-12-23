import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { getCopy, projects, type Language } from '@/lib/content';
import { BrandMark, EngineeringDrawing } from './brand';
import { ServiceCards, ProjectCard } from './cards';
import { getPublicContent } from '@/lib/public-content';
export function InquiryBanner({lang}: {lang: Language}) {
  const t = getCopy(lang);
  return <section className="inquiry-banner"><div className="container banner-inner"><div><h2>{t.inquiryTitle}</h2><p>{t.inquiryText}</p></div>
    <Link href={`/${lang}/inquiry`} className="button button-gold">{t.start}<ArrowUpRight size={18}/></Link></div></section>;
}
export async function Home({lang}: {lang: Language}) {
  const t = getCopy(lang);
  const {services, projects} = await getPublicContent();
  return <>
    <section className="hero"><div className="container hero-inner">
      <div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div>
        <h1>{t.headline}</h1><p>{t.intro}</p>
        <div className="hero-actions"><Link className="button button-gold" href={`/${lang}/inquiry`}>{t.start}<ArrowUpRight size={18}/></Link>
          <Link className="hero-work-link" href={`/${lang}/projects`}>{t.explore}<ArrowRight size={17}/></Link></div>
      </div>
      <div className="hero-visual"><EngineeringDrawing /></div>
    </div></section>
    <section className="section services-section home-services"><div className="container">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>{t.serviceLabel}</div><h2>{t.serviceTitle}</h2></div>
        <Link className="text-link" href={`/${lang}/services`}>{t.services}<ArrowUpRight size={17}/></Link></div>
      <ServiceCards lang={lang} items={services}/>
    </div></section>
    <section className="section muted-section"><div className="container">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>{t.workLabel}</div><h2>{t.workTitle}</h2></div>
        <Link className="text-link" href={`/${lang}/projects`}>{t.allProjects}<ArrowUpRight size={17}/></Link></div>
      <div className="project-grid">{projects.filter(project => project.id !== 'deployment').slice(0,3).map((project, index) => <ProjectCard key={project.id} serviceItems={services} {...{project, index, lang}}/>)}</div>
    </div></section>
    <section className="section home-practice"><div className="container practice-grid"><div className="founder"><div className="founder-mark"><BrandMark className="identity-mark"/></div><div>
      <div className="eyebrow"><span className="eyebrow-line"/>{t.brandLabel}</div><h2>{t.brandTitle}</h2><p>{t.brandText}</p>
      <Link className="text-link" href={`/${lang}/about`}>{t.learn}<ArrowUpRight size={17}/></Link></div></div>
      <div className="home-process"><div className="eyebrow"><span className="eyebrow-line"/>{t.processLabel}</div>
        <div className="process-list">{t.steps.map((step, i) => <span key={step}><small>0{i+1}</small>{step}</span>)}</div>
      </div>
    </div></section>
    <InquiryBanner lang={lang}/>
  </>;
}
