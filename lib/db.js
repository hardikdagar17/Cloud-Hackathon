import { neon } from "@neondatabase/serverless";
export async function db() {
  const sql = neon(process.env.DATABASE_URL);
  await sql`create table if not exists scenarios(id uuid primary key default gen_random_uuid(), name text, input jsonb, result jsonb, created_at timestamptz default now())`;
  return sql;
}
