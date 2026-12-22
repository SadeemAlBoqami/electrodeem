'use client';
import { useState, type FormEvent } from 'react';
import type { Language } from '@/lib/content';

type RequestItem = { id:string; client:string; title:string; status:string; notes:string; followUp:string; email:string; phone:string; clientType:string; service:string; description:string; problem:string; deliverables:string; existing:string; budget:string; timeline:string; received:string };
type Proposal = { id:string; client:string; scope:string; deliverables:string; price:string; duration:string; terms:string; status:string };
type Project = { id:string; client:string; name:string; description:string; start:string; end:string; status:string; budget:string; deliverables:string; notes:string };
type Contract = { id:string; client:string; project:string; scope:string; deliverables:string; value:string; start:string; end:string; terms:string; status:string; proposalId:string };
type Tab = 'overview'|'requests'|'clients'|'proposals'|'contracts'|'projects';
const statuses = ['New','Under Review','Awaiting Client','Proposal Sent','Accepted','Declined','Converted to Project'];
const statusAr = ['جديد','قيد المراجعة','بانتظار العميل','أُرسل العرض','مقبول','مرفوض','حوّل إلى مشروع'];
const initialRequests: RequestItem[] = [
  {id:'ED-001',client:'عميل تجريبي ١',title:'مساعد معرفي',status:'New',notes:'',followUp:'',email:'client1@example.com',phone:'غير محدد',clientType:'شركة',service:'الذكاء الاصطناعي',description:'مساعد للإجابة عن أسئلة الموظفين من مستندات داخلية.',problem:'صعوبة الوصول إلى المعلومات المتفرقة.',deliverables:'واجهة محادثة ودليل استخدام.',existing:'مستندات داخلية',budget:'3,000–5,000 SAR',timeline:'2–4 أسابيع',received:'2026-01-10'},
  {id:'ED-002',client:'عميل تجريبي ٢',title:'تطوير تطبيق ويب',status:'Under Review',notes:'',followUp:'',email:'client2@example.com',phone:'غير محدد',clientType:'فرد',service:'تطوير البرمجيات',description:'تطبيق ويب لإدارة العمليات اليومية.',problem:'الاعتماد على ملفات متفرقة.',deliverables:'تطبيق ويب وتقارير.',existing:'غير محدد',budget:'5,000–10,000 SAR',timeline:'1–3 أشهر',received:'2026-01-11'}
];
const tabs: Tab[] = ['overview','requests','clients','proposals','contracts','projects'];
const words = {
  ar: { overview:'نظرة عامة',requests:'الطلبات',clients:'العملاء',proposals:'العروض',projects:'المشاريع', preview:'معاينة الإدارة', notice:'بيانات تجريبية مؤقتة. التغييرات تختفي عند تحديث الصفحة.', search:'بحث', empty:'لا توجد سجلات بعد.', status:'الحالة', client:'العميل', title:'العنوان', notes:'ملاحظات داخلية', follow:'تاريخ المتابعة', save:'حفظ', add:'إضافة', close:'إغلاق', scope:'النطاق', deliverables:'المخرجات', price:'السعر بالريال', duration:'المدة', terms:'الشروط', name:'الاسم', description:'الوصف', start:'تاريخ البدء', end:'تاريخ الانتهاء المتوقع', budget:'الميزانية بالريال', recent:'الطلبات الأخيرة', total:'إجمالي الطلبات', new:'طلبات جديدة', review:'قيد المراجعة', active:'مشاريع نشطة', edit:'تعديل', draft:'مسودة', sent:'أُرسل', accepted:'مقبول', inProgress:'نشط', complete:'مكتمل' },
  en: { overview:'Overview',requests:'Requests',clients:'Clients',proposals:'Proposals',projects:'Projects', preview:'Admin preview', notice:'Temporary sample data. Changes reset when the page is refreshed.', search:'Search', empty:'No records yet.', status:'Status', client:'Client', title:'Title', notes:'Internal notes', follow:'Follow-up date', save:'Save', add:'Add', close:'Close', scope:'Scope', deliverables:'Deliverables', price:'Price in SAR', duration:'Duration', terms:'Terms', name:'Name', description:'Description', start:'Start date', end:'Expected completion', budget:'Budget in SAR', recent:'Recent requests', total:'Total requests', new:'New requests', review:'Under review', active:'Active projects', edit:'Edit', draft:'Draft', sent:'Sent', accepted:'Accepted', inProgress:'Active', complete:'Completed' }
};
export function AdminPreview({lang}: {lang:Language}) {
  const t = words[lang];
  const [tab,setTab] = useState<Tab>('overview');
  const [requests,setRequests] = useState(initialRequests);
  const [proposals,setProposals] = useState<Proposal[]>([]);
  const [projects,setProjects] = useState<Project[]>([]);
  const [contracts,setContracts] = useState<Contract[]>([]);
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('');
  const [editing,setEditing] = useState<string|null>(null);
  const [sourceProposal,setSourceProposal] = useState('');
  const [clientNames,setClientNames] = useState(['عميل تجريبي ١','عميل تجريبي ٢']);
  const statusLabel = (s:string) => lang === 'ar' ? statusAr[statuses.indexOf(s)] || s : s;
  const changeTab = (next:Tab) => { setTab(next); setEditing(null); setSearch(''); setFilter(''); setSourceProposal(''); };
  const matches = (...values:string[]) => values.join(' ').toLowerCase().includes(search.toLowerCase());
  const field = (name:string,label:string,value='',type='text',required=false) => <label className="field" key={name}><span>{label}</span><input name={name} defaultValue={value} type={type} required={required}/></label>;
  const text = (name:string,label:string,value='') => <label className="field" key={name}><span>{label}</span><textarea name={name} defaultValue={value} rows={3}/></label>;
  const clientField = (value='') => <label className="field"><span>{t.client}</span><select name="client" defaultValue={value} required><option value="" disabled>{t.client}</option>{clientNames.map(n => <option key={n}>{n}</option>)}</select></label>;
  const currentRequest = requests.find(r => r.id === editing);
  const currentProposal = proposals.find(r => r.id === editing);
  const currentProject = projects.find(r => r.id === editing);
  const currentContract = contracts.find(r => r.id === editing);
  const source = proposals.find(p => p.id === sourceProposal && p.status === 'Accepted');
  const extra = lang === 'ar' ? {
    contracts:'العقود والاتفاقيات', details:'تفاصيل الطلب', email:'البريد الإلكتروني', phone:'الجوال', clientType:'نوع العميل', service:'الخدمة المطلوبة', description:'وصف المشروع', problem:'المشكلة الرئيسية', deliverables:'المخرجات المتوقعة', existing:'الأنظمة الحالية', budget:'الميزانية', timeline:'المدة المتوقعة', received:'تاريخ الاستلام', contract:'العقد', value:'قيمة الاتفاق بالريال', terms:'بنود الاتفاق', draft:'مسودة', agreed:'متفق عليه', finished:'مكتمل', project:'المشروع', fromProposal:'من عرض السعر', manual:'إدخال يدوي'
  } : {
    contracts:'Contracts and agreements', details:'Request details', email:'Email', phone:'Phone', clientType:'Client type', service:'Required service', description:'Project description', problem:'Main problem', deliverables:'Expected deliverables', existing:'Existing systems', budget:'Budget', timeline:'Expected timeline', received:'Received date', contract:'Contract', value:'Agreement value in SAR', terms:'Agreement terms', draft:'Draft', agreed:'Agreed', finished:'Completed', project:'Project', fromProposal:'From proposal', manual:'Enter manually'
  };
  function save(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string,string>;
    if (tab === 'requests' && currentRequest) setRequests(requests.map(r => r.id === editing ? {...r, status:data.status, notes:data.notes, followUp:data.followUp} : r));
    if (tab === 'clients' && data.name && !clientNames.includes(data.name)) setClientNames([...clientNames,data.name]);
    if (tab === 'proposals') {
      const item:Proposal = {id:editing === 'new' ? 'PR-' + Date.now() : editing!, client:data.client, scope:data.scope, deliverables:data.deliverables, price:data.price, duration:data.duration, terms:data.terms, status:data.status};
      setProposals(editing === 'new' ? [...proposals,item] : proposals.map(p => p.id === editing ? item : p));
    }
    if (tab === 'projects') {
      const item:Project = {id:editing === 'new' ? 'PJ-' + Date.now() : editing!, client:data.client, name:data.name, description:data.description, start:data.start, end:data.end, status:data.status, budget:data.budget, deliverables:data.deliverables, notes:data.notes};
      setProjects(editing === 'new' ? [...projects,item] : projects.map(p => p.id === editing ? item : p));
    }
    if (tab === 'contracts') {
      const item:Contract = {id:editing === 'new' ? 'CT-' + Date.now() : editing!, client:data.client, project:data.project, scope:data.scope, deliverables:data.deliverables, value:data.value, start:data.start, end:data.end, terms:data.terms, status:data.status, proposalId:sourceProposal || currentContract?.proposalId || ''};
      setContracts(editing === 'new' ? [...contracts,item] : contracts.map(c => c.id === editing ? item : c));
    }
    setEditing(null);
    setSourceProposal('');
  }
  const options = (values:string[], value:string, labels = values) => <label className="field"><span>{t.status}</span><select name="status" defaultValue={value}>{values.map((s,i) => <option key={s} value={s}>{labels[i]}</option>)}</select></label>;
  const requestRows = requests.filter(r => matches(r.id,r.client,r.title) && (!filter || r.status === filter));
  return <div className="container page-content admin-preview">
    <div className="page-heading"><div className="eyebrow">ElectroDeem</div><h1>{t.preview}</h1><p>{t.notice}</p></div>
    <div className="admin-layout"><nav className="admin-nav" aria-label={t.preview}>{tabs.map(key => <button key={key} aria-current={tab === key ? 'page' : undefined} onClick={() => changeTab(key)}>{key === 'contracts' ? extra.contracts : t[key]}</button>)}</nav>
      <section className="admin-panel"><h2>{tab === 'contracts' ? extra.contracts : t[tab]}</h2>
        {tab === 'overview' ? <>
          <div className="admin-stats">{[[t.total,requests.length],[t.new,requests.filter(r => r.status === 'New').length],[t.review,requests.filter(r => r.status === 'Under Review').length],[t.active,projects.filter(p => p.status === 'Active').length]].map(([label,n]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>
          <h3>{t.recent}</h3>{requests.map(r => <button className="admin-row" key={r.id} onClick={() => {changeTab('requests'); setEditing(r.id);}}><span>{r.title}</span><span>{statusLabel(r.status)}</span></button>)}
        </> : <>
          <div className="admin-toolbar"><input aria-label={t.search} placeholder={t.search} value={search} onChange={e => setSearch(e.target.value)}/>
            {tab === 'requests' && <select aria-label={t.status} value={filter} onChange={e => setFilter(e.target.value)}><option value="">{t.status}</option>{statuses.map(s => <option key={s} value={s}>{statusLabel(s)}</option>)}</select>}
            {tab !== 'requests' && <button className="button button-dark" onClick={() => {setSourceProposal(''); setEditing('new');}}>{t.add}</button>}
          </div>
          {editing && <form className="admin-editor" key={editing + sourceProposal} onSubmit={save}>
            {tab === 'requests' && currentRequest && <><h3>{extra.details} · {currentRequest.id}</h3><p>{currentRequest.title}</p>
              <dl className="request-details">{[
                [t.client,currentRequest.client],[extra.email,currentRequest.email],[extra.phone,currentRequest.phone],
                [extra.clientType,currentRequest.clientType],[t.title,currentRequest.title],[extra.service,currentRequest.service],
                [extra.description,currentRequest.description],[extra.problem,currentRequest.problem],[extra.deliverables,currentRequest.deliverables],
                [extra.existing,currentRequest.existing],[extra.budget,currentRequest.budget],[extra.timeline,currentRequest.timeline],[extra.received,currentRequest.received]
              ].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>)}
                <div><dt>{lang === 'ar' ? 'المرفقات' : 'Attachments'}</dt><dd>{lang === 'ar' ? 'لا توجد مرفقات في هذا المثال' : 'No attachments in this example'}</dd></div>
              </dl>
              {options(statuses,currentRequest.status,statuses.map(statusLabel))}{text('notes',t.notes,currentRequest.notes)}{field('followUp',t.follow,currentRequest.followUp,'date')}</>}
            {tab === 'clients' && field('name',t.name,'','text',true)}
            {tab === 'proposals' && <>{clientField(currentProposal?.client)}{field('scope',t.scope,currentProposal?.scope,'text',true)}{text('deliverables',t.deliverables,currentProposal?.deliverables)}{field('price',t.price,currentProposal?.price,'number',true)}{field('duration',t.duration,currentProposal?.duration)}{text('terms',t.terms,currentProposal?.terms)}{options(['Draft','Sent','Accepted'],currentProposal?.status || 'Draft',[t.draft,t.sent,t.accepted])}</>}
            {tab === 'projects' && <>{clientField(currentProject?.client)}{field('name',t.name,currentProject?.name,'text',true)}{text('description',t.description,currentProject?.description)}{field('start',t.start,currentProject?.start,'date')}{field('end',t.end,currentProject?.end,'date')}{field('budget',t.budget,currentProject?.budget,'number')}{text('deliverables',t.deliverables,currentProject?.deliverables)}{text('notes',t.notes,currentProject?.notes)}{options(['Active','Completed'],currentProject?.status || 'Active',[t.inProgress,t.complete])}</>}
            {tab === 'contracts' && <>
              {editing === 'new' && <label className="field"><span>{extra.fromProposal}</span><select value={sourceProposal} onChange={e => setSourceProposal(e.target.value)}>
                <option value="">{extra.manual}</option>{proposals.filter(p => p.status === 'Accepted').map(p => <option value={p.id} key={p.id}>{p.id} · {p.client}</option>)}
              </select></label>}
              {clientField(currentContract?.client || source?.client)}
              {field('project',extra.project,currentContract?.project || '', 'text',true)}
              {text('scope',t.scope,currentContract?.scope || source?.scope)}
              {text('deliverables',t.deliverables,currentContract?.deliverables || source?.deliverables)}
              {field('value',extra.value,currentContract?.value || source?.price || '', 'number',true)}
              {field('start',t.start,currentContract?.start,'date')}{field('end',t.end,currentContract?.end,'date')}
              {text('terms',extra.terms,currentContract?.terms || source?.terms)}
              {options(['Draft','Agreed','Completed'],currentContract?.status || 'Draft',[extra.draft,extra.agreed,extra.finished])}
            </>}
            <div className="admin-toolbar"><button className="button button-dark" type="submit">{t.save}</button><button className="button button-outline-light" type="button" onClick={() => {setEditing(null); setSourceProposal('');}}>{t.close}</button></div>
          </form>}
          {tab === 'requests' && requestRows.map(r => <button className="admin-row" key={r.id} onClick={() => setEditing(r.id)}><span>{r.title} · {r.client}</span><span>{statusLabel(r.status)}</span></button>)}
          {tab === 'clients' && clientNames.filter(n => matches(n)).map(n => <div className="admin-row" key={n}><span>{n}</span><span>{requests.filter(r => r.client === n).length} {t.requests}</span></div>)}
          {tab === 'proposals' && proposals.filter(p => matches(p.id,p.client,p.scope)).map(p => <button className="admin-row" key={p.id} onClick={() => setEditing(p.id)}><span>{p.id} · {p.client}</span><span>{p.price} SAR</span></button>)}
          {tab === 'projects' && projects.filter(p => matches(p.name,p.client)).map(p => <button className="admin-row" key={p.id} onClick={() => setEditing(p.id)}><span>{p.name} · {p.client}</span><span>{p.status === 'Active' ? t.inProgress : t.complete}</span></button>)}
          {tab === 'contracts' && contracts.filter(c => matches(c.id,c.client,c.project)).map(c => <button className="admin-row" key={c.id} onClick={() => {setSourceProposal(''); setEditing(c.id);}}><span>{c.id} · {c.project}</span><span>{c.client}</span></button>)}
          {((tab === 'requests' && !requestRows.length) || (tab === 'clients' && !clientNames.filter(n => matches(n)).length) || (tab === 'proposals' && !proposals.filter(p => matches(p.id,p.client,p.scope)).length) || (tab === 'projects' && !projects.filter(p => matches(p.name,p.client)).length) || (tab === 'contracts' && !contracts.filter(c => matches(c.id,c.client,c.project)).length)) && <p className="admin-empty">{t.empty}</p>}
        </>}
      </section></div>
  </div>;
}
