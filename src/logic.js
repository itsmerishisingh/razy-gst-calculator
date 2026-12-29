// Pure GST logic for India. Works in browser + Node. For guidance only —
// confirm the correct slab for your goods/services with a tax professional.
(function (global) {
  "use strict";
  var SLABS = [0, 5, 12, 18, 28];
  function round2(n) { return Math.round((Number(n) + Number.EPSILON) * 100) / 100; }
  function calculate(input) {
    input = input || {};
    var amount = Number(input.amount);
    var rate = Number(input.rate);
    var mode = input.mode === "inclusive" ? "inclusive" : "exclusive";
    var supply = input.supply === "inter" ? "inter" : "intra";
    if (!isFinite(amount) || amount < 0) throw new Error("Amount must be a number of 0 or more.");
    if (!isFinite(rate) || rate < 0 || rate > 100) throw new Error("GST rate must be between 0 and 100.");
    var base, gst, total;
    if (mode === "exclusive") { base = round2(amount); gst = round2(base * rate / 100); total = round2(base + gst); }
    else { total = round2(amount); base = round2(total * 100 / (100 + rate)); gst = round2(total - base); }
    var cgst = 0, sgst = 0, igst = 0;
    if (supply === "inter") { igst = gst; }
    else { cgst = round2(gst / 2); sgst = round2(gst - cgst); }
    return { amount: round2(amount), rate: rate, mode: mode, supply: supply, base: base, gst: gst, cgst: cgst, sgst: sgst, igst: igst, total: total };
  }
  function formatINR(n) {
    return "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function summaryText(r) {
    var lines = ["GST Calculation", "Base amount: " + formatINR(r.base), "GST (" + r.rate + "%): " + formatINR(r.gst)];
    if (r.supply === "inter") lines.push("IGST: " + formatINR(r.igst));
    else lines.push("CGST (" + (r.rate / 2) + "%): " + formatINR(r.cgst), "SGST (" + (r.rate / 2) + "%): " + formatINR(r.sgst));
    lines.push("Total: " + formatINR(r.total));
    return lines.join("\n");
  }
  var api = { SLABS: SLABS, round2: round2, calculate: calculate, formatINR: formatINR, summaryText: summaryText };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.GstLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
