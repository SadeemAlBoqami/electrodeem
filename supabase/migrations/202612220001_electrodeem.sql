-- ElectroDeem business data. Apply to a new Supabase project.
CREATE SCHEMA IF NOT EXISTS electrodeem;
CREATE TABLE electrodeem.clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name varchar(250) NOT NULL,
  email varchar(254) NOT NULL UNIQUE, phone varchar(250), client_type integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.services (
  id varchar(40) PRIMARY KEY, name_en text NOT NULL, name_ar text NOT NULL,
  description_en text NOT NULL, description_ar text NOT NULL, details jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.portfolio_projects (
  id varchar(80) PRIMARY KEY, service_id varchar(40) NOT NULL REFERENCES electrodeem.services(id),
  title_en text NOT NULL, title_ar text NOT NULL, description_en text NOT NULL, description_ar text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.project_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), client_id uuid NOT NULL REFERENCES electrodeem.clients(id),
  reference varchar(40) NOT NULL UNIQUE, title varchar(250) NOT NULL,
  service_id varchar(40) NOT NULL REFERENCES electrodeem.services(id),
  description text NOT NULL, problem text NOT NULL, expected_deliverables text NOT NULL,
  existing_systems varchar(250), budget_range integer NOT NULL, timeline integer NOT NULL,
  status varchar(40) NOT NULL DEFAULT 'New', follow_up_at date,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON electrodeem.project_requests(client_id);
CREATE INDEX ON electrodeem.project_requests(status, created_at DESC);
CREATE TABLE electrodeem.request_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), request_id uuid NOT NULL REFERENCES electrodeem.project_requests(id),
  body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.request_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), request_id uuid NOT NULL REFERENCES electrodeem.project_requests(id),
  storage_key text NOT NULL, original_name text NOT NULL, content_type text NOT NULL, size_bytes bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), client_id uuid NOT NULL REFERENCES electrodeem.clients(id),
  request_id uuid REFERENCES electrodeem.project_requests(id), reference varchar(40) NOT NULL UNIQUE,
  scope text NOT NULL, price_sar numeric(18,2) NOT NULL, duration text NOT NULL, terms text NOT NULL, status varchar(40) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.proposal_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), proposal_id uuid NOT NULL REFERENCES electrodeem.proposals(id),
  description text NOT NULL
);
CREATE TABLE electrodeem.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), client_id uuid NOT NULL REFERENCES electrodeem.clients(id),
  proposal_id uuid REFERENCES electrodeem.proposals(id), name varchar(250) NOT NULL, description text NOT NULL,
  start_date date, expected_completion date, status varchar(40) NOT NULL, budget_sar numeric(18,2), internal_notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.project_deliverables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), project_id uuid NOT NULL REFERENCES electrodeem.projects(id), description text NOT NULL
);
CREATE TABLE electrodeem.contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), reference varchar(40) NOT NULL UNIQUE,
  client_id uuid NOT NULL REFERENCES electrodeem.clients(id), proposal_id uuid REFERENCES electrodeem.proposals(id),
  project_name varchar(250) NOT NULL, scope text NOT NULL, deliverables text NOT NULL, value_sar numeric(18,2) NOT NULL,
  start_date date, end_date date, terms text NOT NULL, status varchar(40) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE electrodeem.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name varchar(250) NOT NULL, phone varchar(40) NOT NULL,
  request_type varchar(30) NOT NULL, message varchar(5000) NOT NULL, status varchar(30) NOT NULL DEFAULT 'New',
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON electrodeem.contact_messages(created_at DESC);
CREATE TABLE electrodeem.activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), entity_type varchar(40) NOT NULL, entity_id uuid, action text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
