import { C } from "./config.js";
const sum = a => a.reduce((x, y) => x + y, 0);
export function simulate(curve, cap, step = Infinity) {
  const need = curve.map(r => Math.max(C.min, Math.ceil(r / (cap * C.util) - 1e-9)));
  const serving = [];
  let prev = need[23];
  for (let pass = 0; pass < 2; pass++) // second pass lets hour 23 feed hour 0
    need.forEach((n, h) => { prev = serving[h] = Math.min(n, need[(h + 23) % 24], prev + step); });
  const peak = Math.max(...need);
  return { need, serving, peak, billed: sum(serving),
    wastePct: +((1 - sum(need) / (peak * 24)) * 100).toFixed(1),
    breaches: need.flatMap((n, h) => serving[h] < n ? [h] : []) };
}
export function estimate(w) {
  const curve = w?.curve;
  const nums = [w?.users, w?.storageGB, w?.dataOutGB];
  if (!Array.isArray(curve) || curve.length !== 24 || ![...curve, ...nums].every(v => Number.isFinite(v) && v >= 0))
    throw new Error("Send 24 non-negative traffic values, plus users, storageGB and dataOutGB as numbers.");
  const iaas = simulate(curve, C.vm.cap), paas = simulate(curve, C.paas.cap, 1);
  const extra = { storage: w.storageGB * C.storage, transfer: w.dataOutGB * C.transfer };
  const row = (compute, e = extra) => ({ compute: Math.round(compute), ...e, total: Math.round(compute + e.storage + e.transfer) });
  const none = { storage: 0, transfer: 0 };
  const servers = simulate(curve, C.large.cap).peak;
  const costs = {
    "On-demand IaaS": row(iaas.billed * C.vm.price * C.days),
    "Reserved IaaS": row(iaas.peak * C.vm.price * (1 - C.reservedOff) * 24 * C.days),
    "PaaS": row(paas.billed * C.paas.price * C.days),
    "SaaS": row(w.users * C.saasPerUser, none),
    "On-premise": row(servers * (C.onprem.capex / C.onprem.months + C.onprem.upkeep), none),
  };
  const peaky = Math.max(...curve) >= 2 * (sum(curve) / 24);
  const deployment = w.onCampus ? (peaky ? "Hybrid" : "Private") : w.shared ? "Community" : "Public";
  const service = w.osControl ? "IaaS" : !w.onCampus && costs.SaaS.total < costs.PaaS.total ? "SaaS" : "PaaS";
  const reason = [
    w.onCampus ? `Data must stay on campus; traffic is ${peaky ? "peaky, so non-sensitive overflow can go public" : "steady, so private is enough"}.`
      : w.shared ? "Several colleges share it." : "No campus or sharing limit.",
    w.osControl ? "You need OS-level control." : w.onCampus ? "Run PaaS on the private cloud." : `${service} is the cheaper managed option.`,
  ].join(" ");
  const saved = m => (m.peak * 24 - m.billed) * C.vm.price * C.days;
  return { service, deployment, reason, costs, sim: { ...iaas, moneySaved: saved(iaas) } };
}
