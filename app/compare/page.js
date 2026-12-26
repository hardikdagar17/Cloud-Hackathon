import { db } from "../../lib/db.js";
import Report from "../Report";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const q = await searchParams;
  const all = await (await db())`select * from scenarios order by created_at desc limit 100`;
  return <><h1>Compare two scenarios</h1>
    <form>{["a", "b"].map(k => <select key={k} name={k} defaultValue={q[k]} aria-label={"Scenario " + k}>{all.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id.slice(0, 4)})</option>)}</select>)} <button>Compare</button></form>
    <div className="two">{[q.a, q.b].map((id, i) => { const s = all.find(x => x.id === id); return s && <div key={i}><h2>{s.name}</h2><Report r={s.result} /></div>; })}</div></>;
}
