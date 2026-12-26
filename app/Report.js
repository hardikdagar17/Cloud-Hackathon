const rs = n => "₹" + n.toLocaleString("en-IN");
export default function Report({ r }) {
  const s = r.sim, top = s.peak;
  return <section>
    <h2>{r.service} on a {r.deployment.toLowerCase()} cloud</h2><p>{r.reason}</p>
    <div className="scroll"><table><thead><tr><th>Monthly cost</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total</th></tr></thead>
    <tbody>{Object.entries(r.costs).map(([k, c]) => <tr key={k}><th>{k}</th><td>{rs(c.compute)}</td><td>{rs(c.storage)}</td><td>{rs(c.transfer)}</td><td>{rs(c.total)}</td></tr>)}</tbody></table></div>
    <h3>Instances by hour</h3>
    <div className="chart">{s.need.map((n, h) => <div key={h} title={`${h}:00 need ${n}, serving ${s.serving[h]}`} className={s.serving[h] < n ? "breach" : ""}>
      <i style={{ height: `${n / top * 100}%` }} /><span>{h}</span></div>)}</div>
    <p>The top of the chart is fixed provisioning at {top}. Red hours breach the SLA: {s.breaches.join(", ") || "none"}.</p>
    <p>Over-provisioning waste {s.wastePct}%. Scaling saves {rs(s.moneySaved)} a month.</p>
  </section>;
}
