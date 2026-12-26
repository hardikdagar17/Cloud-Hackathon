import { estimate } from "../../../lib/engine.js";
import { db } from "../../../lib/db.js";
export async function POST(req) {
  let input, result;
  try { input = await req.json(); result = estimate(input); }
  catch (e) { return Response.json({ error: e.message }, { status: 400 }); }
  const sql = await db();
  const [r] = await sql`insert into scenarios(name,input,result) values(${String(input.name || "Untitled").slice(0, 60)},${JSON.stringify(input)},${JSON.stringify(result)}) returning id`;
  return Response.json(r, { status: 201 });
}
