import { writeFile } from 'node:fs/promises';
import { services, projects } from '../src/lib/content.ts';
const quote = value => "'" + String(value).replaceAll("'", "''") + "'";
const lines = ['-- Generated from src/lib/content.ts. Existing rows are preserved.'];
for (const s of services) {
  const details = JSON.stringify({problem:s.problem, outputs:s.outputs, tech:s.tech});
  lines.push(`INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES (${[s.id,s.en,s.ar,...s.description,details].map(quote).join(',')})
    ON CONFLICT (id) DO NOTHING;`);
}
for (const p of projects) {
  lines.push(`INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES (${[p.id,p.category,...p.title,...p.description].map(quote).join(',')})
    ON CONFLICT (id) DO NOTHING;`);
}
await writeFile(new URL('../supabase/seed.sql', import.meta.url), lines.join('\n') + '\n');
