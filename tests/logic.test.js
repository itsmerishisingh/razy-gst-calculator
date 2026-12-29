const test = require("node:test");
const assert = require("node:assert/strict");
const G = require("../src/logic.js");

test("exclusive intra-state splits CGST/SGST", () => {
  const r = G.calculate({ amount: 1000, rate: 18, mode: "exclusive", supply: "intra" });
  assert.equal(r.base, 1000); assert.equal(r.gst, 180);
  assert.equal(r.cgst, 90); assert.equal(r.sgst, 90); assert.equal(r.igst, 0); assert.equal(r.total, 1180);
});
test("exclusive inter-state charges IGST", () => {
  const r = G.calculate({ amount: 1000, rate: 18, mode: "exclusive", supply: "inter" });
  assert.equal(r.igst, 180); assert.equal(r.cgst, 0); assert.equal(r.total, 1180);
});
test("inclusive extracts base and GST from total", () => {
  const r = G.calculate({ amount: 1180, rate: 18, mode: "inclusive", supply: "intra" });
  assert.equal(r.base, 1000); assert.equal(r.gst, 180); assert.equal(r.total, 1180);
});
test("odd paise split still adds up", () => {
  const r = G.calculate({ amount: 999, rate: 5, mode: "exclusive", supply: "intra" });
  assert.equal(Math.round((r.cgst + r.sgst) * 100), Math.round(r.gst * 100));
  assert.equal(r.total, Math.round((r.base + r.gst) * 100) / 100);
});
test("zero rate and slabs", () => {
  assert.deepEqual(G.SLABS, [0, 5, 12, 18, 28]);
  const r = G.calculate({ amount: 500, rate: 0 });
  assert.equal(r.gst, 0); assert.equal(r.total, 500);
});
test("invalid input throws, format and summary work", () => {
  assert.throws(() => G.calculate({ amount: -1, rate: 18 }));
  assert.throws(() => G.calculate({ amount: 100, rate: 101 }));
  assert.equal(G.formatINR(1180), "₹1,180.00");
  assert.ok(G.summaryText(G.calculate({ amount: 1000, rate: 18 })).includes("Total: ₹1,180.00"));
});
