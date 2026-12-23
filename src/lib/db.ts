import 'server-only';
import sql from 'mssql';
import { randomUUID } from 'node:crypto';
import type { InquiryInput } from './inquiry-schema';

let poolPromise: Promise<sql.ConnectionPool> | undefined;
export function database() {
  if (!poolPromise) {
    const {SQL_SERVER, SQL_DATABASE, SQL_USER, SQL_PASSWORD} = process.env;
    if (!SQL_SERVER || !SQL_DATABASE || !SQL_USER || !SQL_PASSWORD) throw new Error('Database is not configured');
    const pool = new sql.ConnectionPool({
      server: SQL_SERVER, database: SQL_DATABASE, user: SQL_USER, password: SQL_PASSWORD,
      port: Number(process.env.SQL_PORT || 1433)
    });
    poolPromise = pool.connect().catch(error => { poolPromise = undefined; throw error; });
  }
  return poolPromise;
}
export async function saveInquiry(input: InquiryInput) {
  const { usesPostgres, savePgInquiry } = await import('./postgres');
  if (usesPostgres()) return savePgInquiry(input);
  const { services } = await import('./content');
  if (!services.some(service => service.id === input.service)) throw new Error('Unknown service');
  const pool = await database();
  const transaction = new sql.Transaction(pool);
  const reference = 'DT-' + randomUUID().toUpperCase();
  await transaction.begin();
  try {
    const client = await new sql.Request(transaction)
      .input('name', sql.NVarChar(250), input.fullName)
      .input('email', sql.NVarChar(254), input.email)
      .input('phone', sql.NVarChar(250), input.phone || null)
      .input('type', sql.Int, Number(input.clientType))
      .query(`DECLARE @id uniqueidentifier;
        SELECT @id = Id FROM dbo.Clients WHERE Email = @email;
        IF @id IS NULL BEGIN
          SET @id = NEWID();
          INSERT dbo.Clients (Id, FullName, Email, Phone, ClientType) VALUES (@id, @name, @email, @phone, @type);
        END;
        SELECT @id AS Id;`);
    await new sql.Request(transaction)
      .input('client', sql.UniqueIdentifier, client.recordset[0].Id)
      .input('reference', sql.NVarChar(40), reference)
      .input('title', sql.NVarChar(250), input.projectTitle)
      .input('service', sql.NVarChar(40), input.service)
      .input('description', sql.NVarChar(sql.MAX), input.description)
      .input('problem', sql.NVarChar(sql.MAX), input.problem)
      .input('expected', sql.NVarChar(sql.MAX), input.expected)
      .input('existing', sql.NVarChar(250), input.existing || null)
      .input('budget', sql.Int, Number(input.budget))
      .input('timeline', sql.Int, Number(input.timeline))
      .query(`INSERT dbo.ProjectRequests
        (ClientId, Reference, Title, ServiceId, Description, Problem, ExpectedDeliverables, ExistingSystems, BudgetRange, Timeline)
        VALUES (@client, @reference, @title, @service, @description, @problem, @expected, @existing, @budget, @timeline);`);
    await transaction.commit();
    return reference;
  } catch (error) {
    await transaction.rollback().catch(() => undefined);
    throw error;
  }
}
