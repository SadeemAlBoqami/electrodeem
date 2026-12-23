import 'server-only';
import sql from 'mssql';
import { randomUUID } from 'node:crypto';
import { database } from './db';

type SqlContext = sql.ConnectionPool | sql.Transaction;
const request = (context:SqlContext) => context instanceof sql.Transaction ? new sql.Request(context) : new sql.Request(context);
async function transaction<T>(work:(tx:sql.Transaction) => Promise<T>):Promise<T> {
  const tx = new sql.Transaction(await database());
  await tx.begin();
  try {
    const result = await work(tx);
    await tx.commit();
    return result;
  } catch (error) {
    await tx.rollback().catch(() => undefined);
    throw error;
  }
}

export async function listRequests(search = '', status = '') {
  const pool = await database();
  return (await request(pool)
    .input('search',sql.NVarChar(250),search)
    .input('status',sql.NVarChar(40),status)
    .query(`SELECT r.Id, r.Reference, r.Title, r.Status, r.CreatedAt, r.FollowUpAt, c.FullName AS ClientName
      FROM dbo.ProjectRequests r JOIN dbo.Clients c ON c.Id = r.ClientId
      WHERE (@search = N'' OR r.Title LIKE N'%' + @search + N'%' OR c.FullName LIKE N'%' + @search + N'%' OR r.Reference LIKE N'%' + @search + N'%')
        AND (@status = N'' OR r.Status = @status)
      ORDER BY r.CreatedAt DESC`)).recordset;
}
export async function getRequest(requestId:string) {
  const pool = await database();
  const detail = await request(pool).input('id',sql.UniqueIdentifier,requestId).query(`
    SELECT r.*, c.FullName, c.Email, c.Phone, c.ClientType, s.NameEn AS ServiceNameEn, s.NameAr AS ServiceNameAr
    FROM dbo.ProjectRequests r JOIN dbo.Clients c ON c.Id = r.ClientId JOIN dbo.Services s ON s.Id = r.ServiceId
    WHERE r.Id = @id;
    SELECT Id, Body, CreatedAt FROM dbo.RequestNotes WHERE RequestId = @id ORDER BY CreatedAt DESC;
    SELECT Id, OriginalName, ContentType, SizeBytes, CreatedAt FROM dbo.RequestAttachments WHERE RequestId = @id;`);
  const sets = detail.recordsets as sql.IRecordSet<unknown>[];
  return {request:sets[0][0] ?? null, notes:sets[1], attachments:sets[2]};
}
export async function updateRequest(requestId:string, status:string, followUp:string|null, note = '') {
  return transaction(async tx => {
    const updated = await request(tx).input('id',sql.UniqueIdentifier,requestId)
      .input('status',sql.NVarChar(40),status).input('followUp',sql.Date,followUp)
      .query('UPDATE dbo.ProjectRequests SET Status = @status, FollowUpAt = @followUp, UpdatedAt = SYSUTCDATETIME() WHERE Id = @id');
    if (!updated.rowsAffected[0]) throw new Error('Request not found');
    if (note.trim()) await request(tx).input('id',sql.UniqueIdentifier,requestId).input('body',sql.NVarChar(sql.MAX),note.trim())
      .query('INSERT dbo.RequestNotes (RequestId, Body) VALUES (@id, @body)');
    await request(tx).input('id',sql.UniqueIdentifier,requestId).query(
      "INSERT dbo.ActivityLogs (EntityType, EntityId, Action) VALUES (N'Request', @id, N'Updated')");
  });
}
export async function listClients() {
  return (await request(await database()).query('SELECT * FROM dbo.Clients ORDER BY FullName')).recordset;
}
export async function getClient(clientId:string) {
  const result = await request(await database()).input('id',sql.UniqueIdentifier,clientId).query(`
    SELECT * FROM dbo.Clients WHERE Id = @id;
    SELECT Id, Reference, Title, Status FROM dbo.ProjectRequests WHERE ClientId = @id ORDER BY CreatedAt DESC;
    SELECT Id, Reference, Status, PriceSar FROM dbo.Proposals WHERE ClientId = @id ORDER BY CreatedAt DESC;
    SELECT Id, Name, Status FROM dbo.Projects WHERE ClientId = @id ORDER BY CreatedAt DESC;`);
  const sets = result.recordsets as sql.IRecordSet<unknown>[];
  return {client:sets[0][0] ?? null, requests:sets[1], proposals:sets[2], projects:sets[3]};
}
export type ProposalInput = {clientId:string; requestId:string|null; scope:string; deliverables:string[]; price:number; duration:string; terms:string; status:string};
export async function saveProposal(input:ProposalInput, proposalId?:string) {
  return transaction(async tx => {
    const key = proposalId || randomUUID();
    const values = request(tx).input('id',sql.UniqueIdentifier,key).input('client',sql.UniqueIdentifier,input.clientId)
      .input('request',sql.UniqueIdentifier,input.requestId).input('scope',sql.NVarChar(sql.MAX),input.scope)
      .input('price',sql.Decimal(18,2),input.price).input('duration',sql.NVarChar(250),input.duration)
      .input('terms',sql.NVarChar(sql.MAX),input.terms).input('status',sql.NVarChar(40),input.status);
    if (proposalId) {
      const result = await values.query(`UPDATE dbo.Proposals SET ClientId=@client, RequestId=@request, Scope=@scope,
        PriceSar=@price, Duration=@duration, Terms=@terms, Status=@status, UpdatedAt=SYSUTCDATETIME() WHERE Id=@id`);
      if (!result.rowsAffected[0]) throw new Error('Proposal not found');
      await request(tx).input('id',sql.UniqueIdentifier,key).query('DELETE dbo.ProposalItems WHERE ProposalId=@id');
    } else {
      await values.input('reference',sql.NVarChar(40),'PR-' + randomUUID().slice(0,12).toUpperCase()).query(
        `INSERT dbo.Proposals (Id, Reference, ClientId, RequestId, Scope, PriceSar, Duration, Terms, Status)
          VALUES (@id,@reference,@client,@request,@scope,@price,@duration,@terms,@status)`);
    }
    for (const item of input.deliverables) await request(tx).input('id',sql.UniqueIdentifier,key)
      .input('description',sql.NVarChar(sql.MAX),item).query('INSERT dbo.ProposalItems (ProposalId, Description) VALUES (@id,@description)');
    return key;
  });
}
export async function listProposals() {
  return (await request(await database()).query(`SELECT p.*, c.FullName AS ClientName FROM dbo.Proposals p
    JOIN dbo.Clients c ON c.Id=p.ClientId ORDER BY p.CreatedAt DESC`)).recordset;
}
export type ProjectInput = {clientId:string; proposalId:string|null; name:string; description:string; start:string|null; end:string|null; status:string; budget:number|null; notes:string; deliverables:string[]};
export async function saveProject(input:ProjectInput, projectId?:string) {
  return transaction(async tx => {
    const key = projectId || randomUUID();
    const values = request(tx).input('id',sql.UniqueIdentifier,key).input('client',sql.UniqueIdentifier,input.clientId)
      .input('proposal',sql.UniqueIdentifier,input.proposalId).input('name',sql.NVarChar(250),input.name)
      .input('description',sql.NVarChar(sql.MAX),input.description).input('start',sql.Date,input.start)
      .input('end',sql.Date,input.end).input('status',sql.NVarChar(40),input.status)
      .input('budget',sql.Decimal(18,2),input.budget).input('notes',sql.NVarChar(sql.MAX),input.notes);
    if (projectId) {
      const result = await values.query(`UPDATE dbo.Projects SET ClientId=@client, ProposalId=@proposal, Name=@name,
        Description=@description, StartDate=@start, ExpectedCompletion=@end, Status=@status, BudgetSar=@budget,
        InternalNotes=@notes, UpdatedAt=SYSUTCDATETIME() WHERE Id=@id`);
      if (!result.rowsAffected[0]) throw new Error('Project not found');
      await request(tx).input('id',sql.UniqueIdentifier,key).query('DELETE dbo.ProjectDeliverables WHERE ProjectId=@id');
    } else await values.query(`INSERT dbo.Projects (Id, ClientId, ProposalId, Name, Description, StartDate, ExpectedCompletion, Status, BudgetSar, InternalNotes)
      VALUES (@id,@client,@proposal,@name,@description,@start,@end,@status,@budget,@notes)`);
    for (const item of input.deliverables) await request(tx).input('id',sql.UniqueIdentifier,key)
      .input('description',sql.NVarChar(sql.MAX),item).query('INSERT dbo.ProjectDeliverables (ProjectId, Description) VALUES (@id,@description)');
    return key;
  });
}
export async function listProjects() {
  return (await request(await database()).query(`SELECT p.*, c.FullName AS ClientName FROM dbo.Projects p
    JOIN dbo.Clients c ON c.Id=p.ClientId ORDER BY p.CreatedAt DESC`)).recordset;
}
export type ContractInput = {clientId:string; proposalId:string|null; project:string; scope:string; deliverables:string; value:number; start:string|null; end:string|null; terms:string; status:string};
export async function saveContract(input:ContractInput, contractId?:string) {
  const key = contractId || randomUUID();
  const values = request(await database()).input('id',sql.UniqueIdentifier,key)
    .input('client',sql.UniqueIdentifier,input.clientId).input('proposal',sql.UniqueIdentifier,input.proposalId)
    .input('project',sql.NVarChar(250),input.project).input('scope',sql.NVarChar(sql.MAX),input.scope)
    .input('deliverables',sql.NVarChar(sql.MAX),input.deliverables).input('value',sql.Decimal(18,2),input.value)
    .input('start',sql.Date,input.start).input('end',sql.Date,input.end)
    .input('terms',sql.NVarChar(sql.MAX),input.terms).input('status',sql.NVarChar(40),input.status);
  if (contractId) {
    const result = await values.query(`UPDATE dbo.Contracts SET ClientId=@client, ProposalId=@proposal, ProjectName=@project,
      Scope=@scope, Deliverables=@deliverables, ValueSar=@value, StartDate=@start, EndDate=@end, Terms=@terms,
      Status=@status, UpdatedAt=SYSUTCDATETIME() WHERE Id=@id`);
    if (!result.rowsAffected[0]) throw new Error('Contract not found');
  } else await values.input('reference',sql.NVarChar(40),'CT-' + randomUUID().slice(0,12).toUpperCase()).query(
    `INSERT dbo.Contracts (Id, Reference, ClientId, ProposalId, ProjectName, Scope, Deliverables, ValueSar, StartDate, EndDate, Terms, Status)
      VALUES (@id,@reference,@client,@proposal,@project,@scope,@deliverables,@value,@start,@end,@terms,@status)`);
  return key;
}
export async function listContracts() {
  return (await request(await database()).query(`SELECT c.*, cl.FullName AS ClientName FROM dbo.Contracts c
    JOIN dbo.Clients cl ON cl.Id=c.ClientId ORDER BY c.CreatedAt DESC`)).recordset;
}
export async function listContactMessages() {
  return (await request(await database()).query('SELECT * FROM dbo.ContactMessages ORDER BY CreatedAt DESC')).recordset;
}
