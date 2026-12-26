import { db } from "../../../lib/db.js";
import { notFound } from "next/navigation";
import Report from "../../Report";
export default async function Page({ params }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [s] = await (await db())`select * from scenarios where id=${id}`;
  if (!s) notFound();
  return <><h1>{s.name}</h1><Report r={s.result} /></>;
}
