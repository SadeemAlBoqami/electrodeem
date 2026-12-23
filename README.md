# ElectroDeem

An Arabic and English engineering-practice website built with Next.js, React, TypeScript and Tailwind CSS.

## Local development

Install Node.js 24 and run `npm ci`. Copy `.env.example` to `.env.local`, configure the data provider as described below, then run `npm run dev`. Open `http://localhost:3000`.

## Supabase / PostgreSQL

The application supports PostgreSQL through `pg`. For a new Supabase project, run `supabase/migrations/202612220001_electrodeem.sql` and then `supabase/seed.sql` in the project's SQL editor. The migration creates the `electrodeem` schema. The seed adds the initial services and portfolio entries and preserves existing rows on ID conflicts.

Set `DATA_PROVIDER=postgres` and `DATABASE_URL` to the project's PostgreSQL connection string in the application environment. The website then reads service and portfolio content from PostgreSQL and saves project inquiries and contact messages there. The SQL scripts do not copy existing SQL Server records.

The seed can be regenerated from the original content using `node --experimental-strip-types scripts/generate-supabase-seed.mjs`. Regenerating the file does not change the database.

## Legacy SQL Server

The SQL Server implementation remains available when `DATA_PROVIDER` is unset or set to `sqlserver`. Its initialization scripts are in `sql/`. For a fresh database run `001_schema.sql`, `002_seed.sql`, `003_contact_messages.sql` and `005_contracts.sql`. For a database initialized before the portfolio update, run `004_portfolio_updates.sql` before `005_contracts.sql`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATA_PROVIDER` | `postgres` or `sqlserver` |
| `DATABASE_URL` | PostgreSQL connection string when using PostgreSQL |
| `SQL_SERVER`, `SQL_PORT`, `SQL_DATABASE`, `SQL_USER`, `SQL_PASSWORD` | Legacy SQL Server connection |
| `CONTACT_EMAIL`, `LINKEDIN_URL`, `GITHUB_URL` | Public contact links |
| `RESEND_API_KEY`, `NOTIFICATION_FROM`, `NOTIFICATION_TO` | Optional inquiry notifications |

## Administration status

`src/lib/admin-data.ts` provides business-data operations for requests, clients, proposals, projects, contracts and contact messages. PostgreSQL-specific content operations are in `src/lib/admin-data-postgres.ts`.

The `/ar/admin-preview` and `/en/admin-preview` pages still use temporary sample data. They are not connected to live client records. Administrator sign-in and a live management interface are not implemented. Complete those separately before using the site to manage real client information.

## Build and verification

Run `npm run typecheck` and `npm run build`. After building, `node scripts/smoke.mjs` checks public routes. To verify persistence, use a development database and confirm that a submitted inquiry and contact message appear in the corresponding tables.

The production server uses `npm start`. When deploying to Vercel, use the same data-provider settings in the deployment environment. A successful build alone does not verify database connectivity or email delivery.
