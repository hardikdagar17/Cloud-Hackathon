import assert from "node:assert";
import { estimate } from "./lib/engine.js";
import { TEMPLATES } from "./lib/config.js";
const r = estimate({ users: 500, storageGB: 0, dataOutGB: 0, curve: TEMPLATES["College ERP"] });
assert.deepEqual(Object.values(r.costs).map(c => c.total), [7320, 10368, 8100, 75000, 19333]);
assert.deepEqual(r.sim.breaches, [7, 8, 9, 10, 14, 19]);
assert.equal(r.sim.wastePct, 52.8);
console.log("All tests pass");
