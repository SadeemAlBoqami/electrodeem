'use client';
import { useState } from 'react';
import { getCopy, projects, services, type Language } from '@/lib/content';
import { ProjectCard } from './cards';
export function ProjectFilter({lang, items = projects, serviceItems = services}: {lang: Language; items?:typeof projects; serviceItems?:typeof services}) {
  const [filter, setFilter] = useState('all');
  const t = getCopy(lang);
  return <>
    <div className="filter-list" aria-label={t.filter}>{[{id:'all', label:t.all}, ...serviceItems.filter(s => items.some(p => p.category === s.id)).map(s => ({id:s.id, label:s[lang]}))].map(item =>
      <button key={item.id} className={filter === item.id ? 'filter active' : 'filter'} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div>
    <div className="project-grid">{items.map((project, index) => (filter === 'all' || project.category === filter) && <ProjectCard key={project.id} {...{project, index, lang, serviceItems}}/>)}</div>
  </>;
}
