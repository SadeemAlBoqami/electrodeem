import Link from 'next/link';
import { Bot, Workflow, Code2, Layers3, ClipboardList, MessageSquareText, Megaphone, Server, Cpu, ArrowUpRight } from 'lucide-react';
import { getCopy, localized, projects, services, type Language } from '@/lib/content';
export const serviceIcons = [Bot, Workflow, Code2, Layers3, ClipboardList];
export const serviceIcon = (id:string) => ({ai:Bot, automation:Workflow, software:Code2, infrastructure:Layers3, consulting:ClipboardList}[id] || Code2);
const projectIcons: Record<string, typeof Bot> = { 'labor-law':MessageSquareText, marketing:Megaphone, deployment:Server, 'graduation-iot':Cpu };
export function ServiceCards({lang, items = services}: {lang: Language; items?:typeof services}) {
  return <div className="service-grid">{items.map((s, i) => {
    const Icon = serviceIcon(s.id);
    return <Link className="service-card" href={`/${lang}/services#${s.id}`} key={s.id}>
      <div className="card-top"><span className="service-icon"><Icon size={25} strokeWidth={1.6} /></span><span className="card-number">0{i+1}</span></div>
      <h3>{s[lang]}</h3><p>{localized(s.description, lang)}</p><span className="card-arrow"><ArrowUpRight size={19} /></span>
    </Link>;
  })}</div>;
}
export function ProjectCard({project, lang, index, serviceItems = services}: {project: Pick<typeof projects[number], 'id'|'title'|'description'|'category'>, lang: Language, index: number, serviceItems?:typeof services}) {
  const t = getCopy(lang);
  const Icon = projectIcons[project.id] || Code2;
  return <article className="project-card">
    <div className={`project-art art-${index % 3}`} aria-hidden="true"><span className="art-grid" /><span className="art-symbol"><Icon size={64} strokeWidth={1.2}/></span><span className="art-index">ED / 0{index+1}</span></div>
    <div className="project-body"><div className="small-label">{serviceItems.find(service => service.id === project.category)?.[lang] || t.caseStudy}</div><h3>{localized(project.title, lang)}</h3><p>{localized(project.description, lang)}</p>
    </div>
  </article>;
}
