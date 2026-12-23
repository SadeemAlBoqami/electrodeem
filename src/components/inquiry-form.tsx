'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { getCopy, services, type Language } from '@/lib/content';

export function InquiryForm({lang, initialService, serviceItems = services}: {lang: Language, initialService?: string, serviceItems?:typeof services}) {
  const t = getCopy(lang);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(''); setBusy(true);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch('/api/inquiries', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
      const result = await response.json();
      if (!response.ok || !result.reference) throw new Error('Submission failed');
      setReference(result.reference);
    } catch { setError(t.error); }
    finally { setBusy(false); }
  }
  const field = (name: string, label: string, options: {optional?: boolean, type?: string, multiline?: boolean} = {}) =>
    <label className="field"><span>{label}</span>{options.multiline
      ? <textarea name={name} required={!options.optional} rows={4} maxLength={5000}/>
      : <input name={name} type={options.type || 'text'} required={!options.optional} maxLength={options.type === 'email' ? 254 : 250}/>}</label>;
  const select = (name: string, label: string, items: string[], values?: string[], initial?: string) =>
    <label className="field"><span>{label}</span><select name={name} required defaultValue={initial || ''}>
      <option value="" disabled>{lang === 'ar' ? 'اختر' : 'Select'}</option>
      {items.map((item, i) => <option key={item} value={values?.[i] ?? String(i)}>{item}</option>)}
    </select></label>;
  if (reference) return <div className="success-panel" role="status"><CheckCircle2 size={32}/><h2>{t.success}</h2>
    <p>{t.reference} <strong dir="ltr">{reference}</strong></p><Link className="text-link" href={`/${lang}`}>{t.back}<ArrowUpRight size={16}/></Link></div>;
  return <form className="inquiry-form" onSubmit={submit}>
    <fieldset><legend><span>01</span>{t.clientInfo}</legend><div className="form-grid">
      {field('fullName', t.fullName)}{field('email', t.email, {type:'email'})}{field('phone', t.phone, {optional:true, type:'tel'})}
      {select('clientType', t.clientType, t.clientTypes)}
    </div></fieldset>
    <fieldset><legend><span>02</span>{t.projectInfo}</legend><div className="form-grid">
      {field('projectTitle', t.projectTitle)}{select('service', t.service, serviceItems.map(s => s[lang]), serviceItems.map(s => s.id), initialService)}
      <div className="full-width">{field('description', t.description, {multiline:true})}</div>
      <div className="full-width">{field('problem', t.problem, {multiline:true})}</div>
      <div className="full-width">{field('expected', t.expected, {multiline:true})}</div>
      <div className="full-width">{field('existing', t.existing, {optional:true})}</div>
    </div></fieldset>
    <fieldset><legend><span>03</span>{t.budgetInfo}</legend><div className="form-grid">
      {select('budget', t.budget, t.budgets)}{select('timeline', t.timeline, t.timelines)}
    </div></fieldset>
    {error && <p role="alert" className="form-error">{error}</p>}
    <button className="button button-dark" disabled={busy} type="submit">{busy ? t.submitting : t.submit}<ArrowUpRight size={18}/></button>
  </form>;
}
