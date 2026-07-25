#!/usr/bin/env node
/**
 * Credit accounting for the research operation.
 *
 * The point is NOT to show that credits were consumed — anyone can burn tokens.
 * The point is to show what each run PRODUCED, so a funder can see value per
 * dollar and a maintainer can spot a run that cost a lot and returned nothing.
 *
 * A run that produces no verified change is not a failure — surveillance that
 * finds "nothing material changed" is a real result. But a run that produces
 * nothing REPEATEDLY means the cadence is too tight and should be widened.
 * This module makes that visible instead of letting spend drift.
 *
 * Usage:
 *   node research-engine/credits.mjs            # human report
 *   node research-engine/credits.mjs --json
 *   node research-engine/credits.mjs --grant    # funder-facing summary
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const logPath = join(here, "log", "runs.json");

/**
 * Indicative API pricing (USD per 1M tokens), used to translate token counts
 * into an estimated cost. These are ESTIMATES for internal accounting, not a
 * bill. Update when pricing changes.
 */
export const PRICING = {
  input: 5.0,
  output: 25.0,
  note: "Indicative frontier-model pricing per 1M tokens; estimates only.",
};

export function loadRuns(path = logPath) {
  if (!existsSync(path)) return [];
  return JSON.parse(readFileSync(path, "utf8")).runs || [];
}

/** Estimated USD for a run. Workflows report total tokens; we split by a typical ratio. */
export function estimateCost(run) {
  if (typeof run.estimatedCostUsd === "number") return run.estimatedCostUsd;
  const total = run.tokens || 0;
  // Research workloads are read-heavy: roughly 80% input / 20% output.
  const input = total * 0.8;
  const output = total * 0.2;
  return (input / 1e6) * PRICING.input + (output / 1e6) * PRICING.output;
}

/** Countable outputs — the things a funder actually cares about. */
export function countOutputs(run) {
  const o = run.outputs || {};
  return {
    corrections: o.siteCorrections || 0,
    findings: o.findingsPublished || 0,
    verifiedChanges: o.verifiedChanges || 0,
    predictionsScored: o.predictionsScored || 0,
    safetyIssuesCaught: o.safetyIssuesCaught || 0,
    total:
      (o.siteCorrections || 0) +
      (o.findingsPublished || 0) +
      (o.verifiedChanges || 0) +
      (o.predictionsScored || 0) +
      (o.safetyIssuesCaught || 0),
  };
}

export function report(runs) {
  const rows = runs.map((r) => {
    const cost = estimateCost(r);
    const out = countOutputs(r);
    return { ...r, cost, out, costPerOutput: out.total ? cost / out.total : null };
  });

  const totalCost = rows.reduce((s, r) => s + r.cost, 0);
  const totalTokens = rows.reduce((s, r) => s + (r.tokens || 0), 0);
  const totalOutputs = rows.reduce((s, r) => s + r.out.total, 0);
  const emptyRuns = rows.filter((r) => r.out.total === 0).length;

  // Consecutive empty runs at the tail => the cadence is too aggressive.
  let trailingEmpty = 0;
  for (let i = rows.length - 1; i >= 0; i--) {
    if (rows[i].out.total === 0) trailingEmpty++;
    else break;
  }

  return {
    runs: rows.length,
    totalTokens,
    totalCostUsd: Number(totalCost.toFixed(2)),
    totalOutputs,
    costPerOutputUsd: totalOutputs ? Number((totalCost / totalOutputs).toFixed(2)) : null,
    emptyRuns,
    trailingEmpty,
    cadenceAdvice:
      trailingEmpty >= 3
        ? "Widen the cadence — three or more consecutive runs produced nothing material. Spending credits to confirm 'no change' repeatedly is waste."
        : "Cadence looks productive.",
    rows,
  };
}

/** Funder-facing summary: what the credits bought. */
export function grantSummary(runs) {
  const r = report(runs);
  const agg = runs.reduce(
    (s, x) => {
      const o = countOutputs(x);
      s.corrections += o.corrections;
      s.findings += o.findings;
      s.verified += o.verifiedChanges;
      s.scored += o.predictionsScored;
      s.safety += o.safetyIssuesCaught;
      return s;
    },
    { corrections: 0, findings: 0, verified: 0, scored: 0, safety: 0 },
  );
  return {
    period: runs.length ? `${runs[0].date} → ${runs[runs.length - 1].date}` : "no runs yet",
    runs: r.runs,
    estimatedSpendUsd: r.totalCostUsd,
    verifiedChanges: agg.verified,
    siteCorrections: agg.corrections,
    findingsPublished: agg.findings,
    predictionsScored: agg.scored,
    safetyIssuesCaught: agg.safety,
    costPerOutputUsd: r.costPerOutputUsd,
    everythingPublishedOpenly: true,
  };
}

function main() {
  const runs = loadRuns();
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(report(runs), null, 2));
    return;
  }
  if (process.argv.includes("--grant")) {
    console.log(JSON.stringify(grantSummary(runs), null, 2));
    return;
  }
  const r = report(runs);
  console.log("\n  Research operation — credit accounting");
  console.log("  ────────────────────────────────────────");
  console.log(`  Runs logged           ${r.runs}`);
  console.log(`  Tokens used           ${r.totalTokens.toLocaleString()}`);
  console.log(`  Estimated spend       $${r.totalCostUsd}`);
  console.log(`  Verified outputs      ${r.totalOutputs}`);
  console.log(
    `  Cost per output       ${r.costPerOutputUsd === null ? "n/a" : "$" + r.costPerOutputUsd}`,
  );
  console.log(`  Runs with no change   ${r.emptyRuns}`);
  console.log(`\n  ${r.cadenceAdvice}\n`);
  for (const row of r.rows.slice(-8)) {
    console.log(
      `   ${row.date}  ${row.workflow.padEnd(22)} $${row.cost.toFixed(2).padStart(7)}  ${row.out.total} output(s)`,
    );
  }
  console.log();
}

if (process.argv[1] && process.argv[1].endsWith("credits.mjs")) main();
