import 'server-only';
import { Pool, type PoolClient } from 'pg';
import { randomUUID } from 'node:crypto';
import type { InquiryInput } from './inquiry-schema';

let pool:Pool | undefined;
export function postgres() {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('Database is not configured');
    pool = new Pool({connectionString, max:5});
  }
  return pool;
}
export const usesPostgres = () => process.env.DATA_PROVIDER === 'postgres';
export async function pgTransaction<T>(work:(client:PoolClient) => Promise<T>):Promise<T> {
  const client = await postgres().connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally { client.release(); }
}
export async function savePgInquiry(input:InquiryInput) {
  return pgTransaction(async client => {
    await client.query(`INSERT INTO electrodeem.clients (full_name,email,phone,client_type)
      VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO NOTHING`,
      [input.fullName,input.email,input.phone || null,Number(input.clientType)]);
    const found = await client.query<{id:string}>('SELECT id FROM electrodeem.clients WHERE email=$1',[input.email]);
    const reference = 'ED-' + randomUUID().toUpperCase();
    await client.query(`INSERT INTO electrodeem.project_requests
      (client_id,reference,title,service_id,description,problem,expected_deliverables,existing_systems,budget_range,timeline)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [found.rows[0].id,reference,input.projectTitle,input.service,input.description,input.problem,input.expected,
       input.existing || null,Number(input.budget),Number(input.timeline)]);
    return reference;
  });
}
export async function savePgContact(input:{name:string; phone:string; type:string; message:string}) {
  await postgres().query('INSERT INTO electrodeem.contact_messages (name,phone,request_type,message) VALUES ($1,$2,$3,$4)',
    [input.name,input.phone,input.type,input.message]);
}
