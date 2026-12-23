import 'server-only';
import sql from 'mssql';
import { database } from './db';
export async function saveContactMessage(input: {name:string, phone:string, type:string, message:string}) {
  const { usesPostgres, savePgContact } = await import('./postgres');
  if (usesPostgres()) return savePgContact(input);
  const pool = await database();
  await pool.request()
    .input('name', sql.NVarChar(250), input.name)
    .input('phone', sql.NVarChar(40), input.phone)
    .input('type', sql.NVarChar(30), input.type)
    .input('message', sql.NVarChar(5000), input.message)
    .query('INSERT dbo.ContactMessages (Name, Phone, RequestType, Message) VALUES (@name, @phone, @type, @message)');
}
