# ElectroDeem

A bilingual engineering-practice website built with Next.js, React, TypeScript and Tailwind CSS. Public pages include the home page, services, filterable portfolio case studies, about, contact and a project inquiry form.

## Current scope

The inquiry endpoint validates submissions and writes clients and requests to SQL Server. Optional Resend notifications include the request reference. A successful response is shown only after the database write completes. Notifications are best-effort.

The private admin dashboard, administrator accounts, attachment uploads and management screens are not implemented. The schema includes tables for future request notes, proposals, projects and activity records. Public portfolio and service copy currently lives in `src/lib/content.ts` and is not editable through a dashboard. The application is **not ready for production use with private client data**.

## Local setup

1. Install Node.js 24 and npm.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local`.
4. Create a SQL Server database and run `sql/001_schema.sql`, `sql/002_seed.sql` and `sql/003_contact_messages.sql` in order. For a database initialized before the portfolio update, also run `sql/004_portfolio_updates.sql`.
5. Fill in the SQL connection values in `.env.local`.
6. Run `npm run dev` and open `http://localhost:3000`.

Without a configured database, public pages work and inquiry submissions return an error. Contact links appear when the corresponding environment variables are populated.

## Configuration

| Variable | Purpose |
| --- | --- |
| `SQL_SERVER`, `SQL_PORT`, `SQL_DATABASE` | SQL Server connection destination |
| `SQL_USER`, `SQL_PASSWORD` | Database account |
| `CONTACT_EMAIL`, `LINKEDIN_URL`, `GITHUB_URL` | Public contact links |
| `RESEND_API_KEY`, `NOTIFICATION_FROM`, `NOTIFICATION_TO` | Optional inquiry notification delivery |

All three notification values are needed to enable delivery. No contact details or credentials are supplied by default.

## Routes

The root redirects to the preferred language. Each language has routes at `/en` and `/ar`, with `/services`, `/projects`, `/about`, `/contact` and `/inquiry` appended. The language selector stores the preference. The inquiry form posts to `/api/inquiries`.

## Data model

Clients have many project requests, proposals and projects. Services are referenced by requests and portfolio projects. Requests may have notes and attachment metadata. Proposals contain items and may link to a request. Projects may link to a proposal and contain deliverables. Activity logs record entity references.

The initial schema and seed scripts are for a fresh database. Timestamps use UTC. Updates to records must also update `UpdatedAt` explicitly.

## Build and deployment

Run `npm run typecheck`, `npm run build` and `npm start` to build and run the production server. Supply environment variables through the hosting environment. The application requires a running Node.js server and a reachable SQL Server instance. SQL Server is intended to remain on a private network, with the application hosted on that network or connected through a private connection.

Complete the missing private administration and production-readiness work before accepting real client inquiries. Local development alone does not verify SQL Server or email delivery.

## Testing checklist

- Run `npm run typecheck` and `npm run build`.
- After building, run `node scripts/smoke.mjs` to check public routes.
- Check navigation, project filters, mobile layout and Arabic right-to-left rendering in a browser.
- With a development database configured, submit an inquiry and confirm its request reference and database record.
- With notification settings configured, verify delivery to the designated recipient.
- Admin authentication, authorization, request updates and attachment workflows remain unimplemented and require testing when added.
