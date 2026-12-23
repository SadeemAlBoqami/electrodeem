
import 'server-only';

import { usesPostgres } from './postgres';
import * as legacy from './admin-data-sqlserver';
import * as pg from './admin-data-postgres';

export type {
  ProposalInput,
  ProjectInput,
  ContractInput,
} from './admin-data-sqlserver';

type AdminRequest = {
  Id: string;
  Title: string | null;
  Reference: string | null;
  ClientName: string | null;
  Status: string | null;
  CreatedAt: string | Date | null;
  FollowUpAt?: string | Date | null;
};

type AdminMessage = {
  Id: string;
  Name: string | null;
  Phone: string | null;
  RequestType: string | null;
  Message: string | null;
  Status: string | null;
  CreatedAt: string | Date | null;
};

type AdminNote = {
  Id: string;
  Body: string;
  CreatedAt: string | Date | null;
};

type AdminAttachment = {
  Id: string;
  OriginalName: string;
  ContentType: string;
  SizeBytes: number;
  CreatedAt: string | Date | null;
};

type AdminRequestDetails = {
  request: Record<string, any> | null;
  notes: AdminNote[];
  attachments: AdminAttachment[];
};

const store = () => usesPostgres() ? pg : legacy;

export const listRequests = async (search = '', status = ''): Promise<AdminRequest[]> =>
  await store().listRequests(search, status) as AdminRequest[];

export const getRequest = async (id: string): Promise<AdminRequestDetails> =>
  await store().getRequest(id) as AdminRequestDetails;

export const updateRequest = (
  id: string,
  status: string,
  followUp: string | null,
  note = ''
) => store().updateRequest(id, status, followUp, note);

export const listClients = () => store().listClients();

export const getClient = (id: string) => store().getClient(id);

export const saveProposal = (
  input: import('./admin-data-sqlserver').ProposalInput,
  id?: string
) => store().saveProposal(input, id);

export const listProposals = () => store().listProposals();

export const saveProject = (
  input: import('./admin-data-sqlserver').ProjectInput,
  id?: string
) => store().saveProject(input, id);

export const listProjects = () => store().listProjects();

export const saveContract = (
  input: import('./admin-data-sqlserver').ContractInput,
  id?: string
) => store().saveContract(input, id);

export const listContracts = () => store().listContracts();

export const listContactMessages = async (): Promise<AdminMessage[]> =>
  await store().listContactMessages() as AdminMessage[];
