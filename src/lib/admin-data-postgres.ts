import 'server-only';
import { randomUUID } from 'node:crypto';
import { postgres, pgTransaction } from './postgres';
import type { ProposalInput, ProjectInput, ContractInput } from './admin-data-sqlserver';
import type { services, projects } from './content';

const pascal = (row:Record<string,unknown>) => Object.fromEntries(Object.entries(row).map(([key,value]) =>
  [key.replace(/(^|_)([a-z])/g, (_, _prefix:string, letter:string) => letter.toUpperCase()),value]));
const rows = (data:Record<string,unknown>[]) => data.map(pascal);
export async function listRequests(search = '', status = '') {
  const result = await postgres().query(`SELECT r.id,r.reference,r.title,r.status,r.created_at,r.follow_up_at,c.full_name AS client_name
    FROM electrodeem.project_requests r JOIN electrodeem.clients c ON c.id=r.client_id
    WHERE ($1='' OR r.title ILIKE '%' || $1 || '%' OR c.full_name ILIKE '%' || $1 || '%' OR r.reference ILIKE '%' || $1 || '%')
      AND ($2='' OR r.status=$2) ORDER BY r.created_at DESC`,[search,status]);
  return rows(result.rows);
}
export async function getRequest(id:string) {
  const pool = postgres();
  const [detail,notes,attachments] = await Promise.all([
    pool.query(`SELECT r.*, c.full_name,c.email,c.phone,c.client_type,s.name_en AS service_name_en,s.name_ar AS service_name_ar
      FROM electrodeem.project_requests r JOIN electrodeem.clients c ON c.id=r.client_id
      JOIN electrodeem.services s ON s.id=r.service_id WHERE r.id=$1`,[id]),
    pool.query('SELECT id,body,created_at FROM electrodeem.request_notes WHERE request_id=$1 ORDER BY created_at DESC',[id]),
    pool.query('SELECT id,original_name,content_type,size_bytes,created_at FROM electrodeem.request_attachments WHERE request_id=$1',[id])
  ]);
  return {request:detail.rows[0] ? pascal(detail.rows[0]) : null, notes:rows(notes.rows), attachments:rows(attachments.rows)};
}
export async function updateRequest(id:string, status:string, followUp:string|null, note = '') {
  return pgTransaction(async client => {
    const result = await client.query('UPDATE electrodeem.project_requests SET status=$2,follow_up_at=$3,updated_at=now() WHERE id=$1',[id,status,followUp]);
    if (!result.rowCount) throw new Error('Request not found');
    if (note.trim()) await client.query('INSERT INTO electrodeem.request_notes (request_id,body) VALUES ($1,$2)',[id,note.trim()]);
    await client.query("INSERT INTO electrodeem.activity_logs (entity_type,entity_id,action) VALUES ('Request',$1,'Updated')",[id]);
  });
}
export async function listClients() {
  return rows((await postgres().query('SELECT * FROM electrodeem.clients ORDER BY full_name')).rows);
}
export async function saveClient(input:{fullName:string; email:string; phone:string|null; clientType:number}, id?:string) {
  if (id) {
    const result = await postgres().query(`UPDATE electrodeem.clients SET full_name=$2,email=$3,phone=$4,client_type=$5,updated_at=now()
      WHERE id=$1 RETURNING id`,[id,input.fullName,input.email,input.phone,input.clientType]);
    if (!result.rowCount) throw new Error('Client not found');
    return result.rows[0].id as string;
  }
  const result = await postgres().query(`INSERT INTO electrodeem.clients (full_name,email,phone,client_type)
    VALUES ($1,$2,$3,$4) RETURNING id`,[input.fullName,input.email,input.phone,input.clientType]);
  return result.rows[0].id as string;
}
export async function getClient(id:string) {
  const pool = postgres();
  const [client,requests,proposals,projects] = await Promise.all([
    pool.query('SELECT * FROM electrodeem.clients WHERE id=$1',[id]),
    pool.query('SELECT id,reference,title,status FROM electrodeem.project_requests WHERE client_id=$1 ORDER BY created_at DESC',[id]),
    pool.query('SELECT id,reference,status,price_sar FROM electrodeem.proposals WHERE client_id=$1 ORDER BY created_at DESC',[id]),
    pool.query('SELECT id,name,status FROM electrodeem.projects WHERE client_id=$1 ORDER BY created_at DESC',[id])
  ]);
  return {client:client.rows[0] ? pascal(client.rows[0]) : null, requests:rows(requests.rows), proposals:rows(proposals.rows), projects:rows(projects.rows)};
}
export async function saveProposal(input:ProposalInput, id?:string) {
  return pgTransaction(async client => {
    const key = id || randomUUID();
    const values = [key,input.clientId,input.requestId,input.scope,input.price,input.duration,input.terms,input.status];
    if (id) {
      const result = await client.query(`UPDATE electrodeem.proposals SET client_id=$2,request_id=$3,scope=$4,price_sar=$5,
        duration=$6,terms=$7,status=$8,updated_at=now() WHERE id=$1`,values);
      if (!result.rowCount) throw new Error('Proposal not found');
      await client.query('DELETE FROM electrodeem.proposal_items WHERE proposal_id=$1',[key]);
    } else await client.query(`INSERT INTO electrodeem.proposals (id,client_id,request_id,scope,price_sar,duration,terms,status,reference)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[...values,'PR-' + randomUUID().slice(0,12).toUpperCase()]);
    for (const item of input.deliverables) await client.query('INSERT INTO electrodeem.proposal_items (proposal_id,description) VALUES ($1,$2)',[key,item]);
    return key;
  });
}
export async function listProposals() {
  return rows((await postgres().query(`SELECT p.*,c.full_name AS client_name FROM electrodeem.proposals p
    JOIN electrodeem.clients c ON c.id=p.client_id ORDER BY p.created_at DESC`)).rows);
}
export async function getProposal(id:string) {
  const pool = postgres();
  const [proposal,items] = await Promise.all([
    pool.query('SELECT * FROM electrodeem.proposals WHERE id=$1',[id]),
    pool.query('SELECT * FROM electrodeem.proposal_items WHERE proposal_id=$1',[id])
  ]);
  return {proposal:proposal.rows[0] ? pascal(proposal.rows[0]) : null, items:rows(items.rows)};
}
export async function saveProject(input:ProjectInput, id?:string) {
  return pgTransaction(async client => {
    const key = id || randomUUID();
    const values = [key,input.clientId,input.proposalId,input.name,input.description,input.start,input.end,input.status,input.budget,input.notes];
    if (id) {
      const result = await client.query(`UPDATE electrodeem.projects SET client_id=$2,proposal_id=$3,name=$4,description=$5,
        start_date=$6,expected_completion=$7,status=$8,budget_sar=$9,internal_notes=$10,updated_at=now() WHERE id=$1`,values);
      if (!result.rowCount) throw new Error('Project not found');
      await client.query('DELETE FROM electrodeem.project_deliverables WHERE project_id=$1',[key]);
    } else await client.query(`INSERT INTO electrodeem.projects
      (id,client_id,proposal_id,name,description,start_date,expected_completion,status,budget_sar,internal_notes)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,values);
    for (const item of input.deliverables) await client.query('INSERT INTO electrodeem.project_deliverables (project_id,description) VALUES ($1,$2)',[key,item]);
    return key;
  });
}
export async function listProjects() {
  return rows((await postgres().query(`SELECT p.*,c.full_name AS client_name FROM electrodeem.projects p
    JOIN electrodeem.clients c ON c.id=p.client_id ORDER BY p.created_at DESC`)).rows);
}
export async function getProject(id:string) {
  const pool = postgres();
  const [project,items] = await Promise.all([
    pool.query('SELECT * FROM electrodeem.projects WHERE id=$1',[id]),
    pool.query('SELECT * FROM electrodeem.project_deliverables WHERE project_id=$1',[id])
  ]);
  return {project:project.rows[0] ? pascal(project.rows[0]) : null, deliverables:rows(items.rows)};
}
export async function saveContract(input:ContractInput, id?:string) {
  const key = id || randomUUID();
  const values = [key,input.clientId,input.proposalId,input.project,input.scope,input.deliverables,input.value,input.start,input.end,input.terms,input.status];
  if (id) {
    const result = await postgres().query(`UPDATE electrodeem.contracts SET client_id=$2,proposal_id=$3,project_name=$4,
      scope=$5,deliverables=$6,value_sar=$7,start_date=$8,end_date=$9,terms=$10,status=$11,updated_at=now() WHERE id=$1`,values);
    if (!result.rowCount) throw new Error('Contract not found');
  } else await postgres().query(`INSERT INTO electrodeem.contracts
    (id,client_id,proposal_id,project_name,scope,deliverables,value_sar,start_date,end_date,terms,status,reference)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,[...values,'CT-' + randomUUID().slice(0,12).toUpperCase()]);
  return key;
}
export async function listContracts() {
  return rows((await postgres().query(`SELECT c.*,cl.full_name AS client_name FROM electrodeem.contracts c
    JOIN electrodeem.clients cl ON cl.id=c.client_id ORDER BY c.created_at DESC`)).rows);
}
export async function listContactMessages() {
  return rows((await postgres().query('SELECT * FROM electrodeem.contact_messages ORDER BY created_at DESC')).rows);
}
export async function saveService(service:(typeof services)[number]) {
  const details = JSON.stringify({problem:service.problem, outputs:service.outputs, tech:service.tech});
  await postgres().query(`INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ($1,$2,$3,$4,$5,$6::jsonb) ON CONFLICT (id) DO UPDATE SET
    name_en=EXCLUDED.name_en,name_ar=EXCLUDED.name_ar,description_en=EXCLUDED.description_en,
    description_ar=EXCLUDED.description_ar,details=EXCLUDED.details,updated_at=now()`,
    [service.id,service.en,service.ar,service.description[0],service.description[1],details]);
}
export async function savePortfolioProject(project:(typeof projects)[number]) {
  await postgres().query(`INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO UPDATE SET service_id=EXCLUDED.service_id,
    title_en=EXCLUDED.title_en,title_ar=EXCLUDED.title_ar,description_en=EXCLUDED.description_en,
    description_ar=EXCLUDED.description_ar,updated_at=now()`,
    [project.id,project.category,...project.title,...project.description]);
}
