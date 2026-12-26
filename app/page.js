"use client";
import { useState } from "react";
import { TEMPLATES } from "../lib/config.js";
import Report from "./Report";
export default function Home() {
  const [f, set] = useState({ name: "", users: 500, storageGB: 50, dataOutGB: 100, curve: TEMPLATES["College ERP"].join(","), osControl: false, onCampus: false, shared: false });
  const [r, setR] = useState(null), [msg, setMsg] = useState("");
  const body = () => JSON.stringify({ ...f, curve: f.curve.split(",").map(v => v.trim() === "" ? null : Number(v)) });
  async function send(url) {
    setMsg("Working…");
    try {
      const res = await fetch(url, { method: "POST", body: body() }), d = await res.json();
      if (!res.ok) return setMsg(d.error);
      if (d.id) location.href = "/scenario/" + d.id; else { setR(d); setMsg(""); }
    } catch { setMsg("Could not reach the server. Check the database setting and try again."); }
  }
  const field = (k, label, type = "number") => <label>{label}<input type={type} value={f[k]} onChange={e => set({ ...f, [k]: type === "number" ? Number(e.target.value) : e.target.value })} /></label>;
  const check = (k, label) => <label className="check"><input type="checkbox" checked={f[k]} onChange={e => set({ ...f, [k]: e.target.checked })} />{label}</label>;
  return <>
    <h1>How should you run it on the cloud?</h1>
    {field("name", "Scenario name", "text")}{field("users", "Users")}{field("storageGB", "Storage (GB)")}{field("dataOutGB", "Data out per month (GB)")}
    <label>Traffic template<select onChange={e => set({ ...f, curve: TEMPLATES[e.target.value].join(",") })}>{Object.keys(TEMPLATES).map(t => <option key={t}>{t}</option>)}</select></label>
    <label>Requests per second, hours 0–23<textarea rows="3" value={f.curve} onChange={e => set({ ...f, curve: e.target.value })} /></label>
    {check("osControl", "I need OS-level control")}{check("onCampus", "Data must stay on campus")}{check("shared", "Several colleges will share it")}
    <button onClick={() => send("/api/estimate")}>Estimate cost</button> <button onClick={() => send("/api/scenarios")}>Save scenario</button>
    <p role="status">{msg}</p>{r && <Report r={r} />}
  </>;
}
