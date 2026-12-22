'use client';
import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import type { Language } from '@/lib/content';

const labels = {
  ar: { name:'الاسم', phone:'رقم الجوال', type:'نوع الطلب', message:'نص الرسالة', types:['استفسار','شكوى','اقتراح','طلب مشروع','أخرى'], choose:'اختر نوع الطلب', send:'إرسال الرسالة', sending:'جارٍ الإرسال…', success:'تم إرسال رسالتك بنجاح.', error:'تعذر إرسال الرسالة. حاول مجددًا.' },
  en: { name:'Name', phone:'Mobile number', type:'Request type', message:'Message', types:['Inquiry','Complaint','Suggestion','Project request','Other'], choose:'Select a request type', send:'Send message', sending:'Sending…', success:'Your message was sent successfully.', error:'Your message could not be sent. Please try again.' }
};
const types = ['inquiry','complaint','suggestion','project','other'];
export function ContactForm({lang}: {lang: Language}) {
  const t = labels[lang];
  const [state, setState] = useState<'idle'|'sending'|'success'|'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState('sending');
    try {
      const response = await fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
      if (!response.ok) throw new Error('Message not saved');
      form.reset();
      setState('success');
    } catch { setState('error'); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid">
      <label className="field"><span>{t.name}</span><input name="name" autoComplete="name" required minLength={2} maxLength={250}/></label>
      <label className="field"><span>{t.phone}</span><input name="phone" type="tel" autoComplete="tel" dir="ltr" required minLength={7} maxLength={40}/></label>
      <label className="field full-width"><span>{t.type}</span><select name="type" required defaultValue="">
        <option value="" disabled>{t.choose}</option>{t.types.map((type, i) => <option key={type} value={types[i]}>{type}</option>)}
      </select></label>
      <label className="field full-width"><span>{t.message}</span><textarea name="message" required minLength={5} maxLength={5000} rows={6}/></label>
    </div>
    {state === 'success' && <p className="contact-success" role="status"><CheckCircle2 size={18}/>{t.success}</p>}
    {state === 'error' && <p className="form-error" role="alert">{t.error}</p>}
    <button type="submit" className="button button-dark" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}<Send size={17}/></button>
  </form>;
}
