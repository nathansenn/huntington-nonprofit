#!/usr/bin/env node
/**
 * Calibration report for the public prediction ledger.
 *
 * Answers the question a donor, a scientist, or a grant reviewer should ask:
 * "when this foundation says it believes something, how often is it right?"
 *
 * Usage:  node research-engine/calibration.mjs [--json]
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const ledgerPath = join(here, "ledger", "predictions.json");

export function loadPredictions(path = ledgerPath) {
  return JSON.parse(readFileSync(path, "utf8")).predictions;
}

export function calibrate(predictions) {
  const resolved = predictions.filter((p) =>
    ["confirmed", "refuted", "partly-confirmed"].includes(p.status),
  );
  const confirmed = resolved.filter((p) => p.status === "confirmed").length;
  const refuted = resolved.filter((p) => p.status === "refuted").length;
  const partly = resolved.filter((p) => p.status === "partly-confirmed").length;
  const open = predictions.filter((p) => p.status === "open").length;

  // Partial credit: confirmed = 1, partly = 0.5, refuted = 0.
  const score = confirmed + partly * 0.5;
  const accuracy = resolved.length ? score / resolved.length : null;

  return {
    total: predictions.length,
    open,
    resolved: resolved.length,
    confirmed,
    partlyConfirmed: partly,
    refuted,
    accuracy, // null until something resolves
    accuracyPct: accuracy === null ? null : Math.round(accuracy * 100),
  };
}

/** Predictions with no resolution that are older than `days` — our follow-up debt. */
export function stalePredictions(predictions, days = 365, now = new Date()) {
  return predictions.filter((p) => {
    if (p.status !== "open") return false;
    const age = (now - new Date(p.date)) / 86400000;
    return age > days;
  });
}

/** Integrity rules the ledger itself must satisfy. */
export function validateLedger(predictions) {
  const errors = [];
  const seen = new Set();
  for (const p of predictions) {
    if (seen.has(p.id)) errors.push(`duplicate id: ${p.id}`);
    seen.add(p.id);
    if (!p.test || !p.expect) errors.push(`${p.id}: missing test/expect`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date || "")) errors.push(`${p.id}: bad date`);
    if (p.status !== "open") {
      if (!p.resolution) errors.push(`${p.id}: resolved but no resolution text`);
      if (!p.resolvedDate) errors.push(`${p.id}: resolved but no resolvedDate`);
      if (!(p.sources || []).length) errors.push(`${p.id}: resolved but no sources`);
    }
  }
  return errors;
}

function main() {
  const preds = loadPredictions();
  const c = calibrate(preds);
  const stale = stalePredictions(preds);
  const errors = validateLedger(preds);

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ ...c, stale: stale.map((s) => s.id), errors }, null, 2));
    return;
  }

  console.log("\n  Prediction ledger — calibration report");
  console.log("  ─────────────────────────────────────────");
  console.log(`  Total predictions      ${c.total}`);
  console.log(`  Still open             ${c.open}`);
  console.log(`  Resolved               ${c.resolved}`);
  console.log(`    ✓ confirmed          ${c.confirmed}`);
  console.log(`    ~ partly confirmed   ${c.partlyConfirmed}`);
  console.log(`    ✗ refuted            ${c.refuted}`);
  console.log(
    `  Accuracy so far        ${c.accuracyPct === null ? "n/a (nothing resolved yet)" : c.accuracyPct + "%"}`,
  );
  if (stale.length) console.log(`  ⚠ stale >1yr unresolved: ${stale.map((s) => s.id).join(", ")}`);
  if (errors.length) {
    console.log("\n  Ledger integrity errors:");
    for (const e of errors) console.log(`    ✗ ${e}`);
    process.exitCode = 1;
  } else {
    console.log("\n  Ledger integrity: OK");
  }
  console.log(
    "\n  Note: a low score is not failure — it is information. Publishing\n" +
      "  predictions we later disprove is the point of the method.\n",
  );
}

if (process.argv[1] && process.argv[1].endsWith("calibration.mjs")) main();
