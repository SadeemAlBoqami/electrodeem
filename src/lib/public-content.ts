import 'server-only';
import { cache } from 'react';
import { z } from 'zod';
import { services, projects } from './content';
import { postgres, usesPostgres } from './postgres';

const detailsSchema = z.object({
  problem:z.array(z.string()).min(2), outputs:z.array(z.array(z.string())).min(2), tech:z.array(z.string())
});
export const getPublicContent = cache(async () => {
  if (!usesPostgres()) return {services, projects};
  const pool = postgres();
  const [serviceRows, projectRows] = await Promise.all([
    pool.query('SELECT id,name_en,name_ar,description_en,description_ar,details FROM electrodeem.services ORDER BY created_at,id'),
    pool.query('SELECT id,service_id,title_en,title_ar,description_en,description_ar FROM electrodeem.portfolio_projects ORDER BY created_at,id')
  ]);
  return {
    services:serviceRows.rows.map(row => ({
      id:String(row.id), en:String(row.name_en), ar:String(row.name_ar),
      description:[String(row.description_en),String(row.description_ar)], ...detailsSchema.parse(row.details)
    })),
    projects:projectRows.rows.map(row => ({
      id:String(row.id), category:String(row.service_id), title:[String(row.title_en),String(row.title_ar)],
      description:[String(row.description_en),String(row.description_ar)]
    }))
  };
});
