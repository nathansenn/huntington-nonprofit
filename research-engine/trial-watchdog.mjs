#!/usr/bin/env node
/**
 * Trial-status watchdog.
 *
 * Checks every study we publish against the live ClinicalTrials.gov record and
 * reports drift. This exists because of a real incident: in July 2026 Roche
 * discontinued POINT-HD while the registry still displayed "RECRUITING". A
 * family reading our site could have chased a dead trial.
 *
 * Two directions of drift, both dangerous:
 *   1. We say recruiting, the registry says terminated/withdrawn/completed
 *      -> we are sending families somewhere that no longer exists.
 *   2. The registry says recruiting, but the sponsor has announced a stop
 *      -> the registry itself is stale; only a human/AI sweep catches this,
 *      so we flag anything we list as stopped that the registry still shows
 *      as live, to keep that discrepancy visible rather than silently trusted.
 *
 * Costs no AI credits. Safe to run frequently.
 *
 * Usage: node research-engine/trial-watchdog.mjs [--json]
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const trialsFile = join(here, "..", "app", "lib", "trials.js");

const DEAD = ["TERMINATED", "WITHDRAWN", "SUSPENDED", "NO_LONGER_AVAILABLE"];
const CLOSED = ["ACTIVE_NOT_RECRUITING", "COMPLETED", "ENROLLING_BY_INVITATION"];

/** Pull NCT ids + how we present each study, without importing JSX-adjacent code. */
export function extractTrials(src = readFileSync(trialsFile, "utf8")) {
  const out = [];
  const blocks = src.split(/\n  \{\n/).slice(1);
  for (const b of blocks) {
    const id = b.match(/id:\s*"([^"]+)"/)?.[1];
    const name = b.match(/name:\s*"([^"]+)"/)?.[1];
    const status = b.match(/statusLabel:\s*"([^"]+)"/)?.[1];
    const url = b.match(/url:\s*"([^"]+)"/)?.[1] || "";
    const nct = url.match(/(NCT\d{8})/)?.[1];
    if (id && name) out.push({ id, name, statusLabel: status || "", url, nct });
  }
  return out;
}

async function fetchStatus(nct) {
  const res = await fetch(
    `https://clinicaltrials.gov/api/v2/studies/${nct}?fields=OverallStatus,BriefTitle`,
    { headers: { accept: "application/json" } },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  return {
    status: j?.protocolSection?.statusModule?.overallStatus || "UNKNOWN",
    title: j?.protocolSection?.identificationModule?.briefTitle || "",
  };
}

export function assess(trial, registryStatus) {
  const weSayOpen = /recruiting|enrolling|open/i.test(trial.statusLabel);
  const weSayClosed = /closed|not recruiting|discontinued|stopped/i.test(trial.statusLabel);

  if (DEAD.includes(registryStatus)) {
    return {
      level: "critical",
      message: `Registry says ${registryStatus}. Remove or mark as stopped immediately.`,
    };
  }
  if (weSayOpen && CLOSED.includes(registryStatus)) {
    return {
      level: "critical",
      message: `We present this as open, but the registry says ${registryStatus}.`,
    };
  }
  if (weSayClosed && registryStatus === "RECRUITING") {
    return {
      level: "review",
      message:
        "Registry still shows RECRUITING while we list it as closed/stopped. If a sponsor announced a stop, the registry is stale — keep our label and re-confirm.",
    };
  }
  return { level: "ok", message: `Registry: ${registryStatus}` };
}

async function main() {
  const trials = extractTrials();
  const checkable = trials.filter((t) => t.nct);
  const results = [];

  for (const t of checkable) {
    try {
      const reg = await fetchStatus(t.nct);
      results.push({ ...t, registryStatus: reg.status, ...assess(t, reg.status) });
    } catch (e) {
      results.push({
        ...t,
        registryStatus: "FETCH_FAILED",
        level: "review",
        message: `Could not check (${e.message}). Verify manually.`,
      });
    }
  }

  const critical = results.filter((r) => r.level === "critical");
  const review = results.filter((r) => r.level === "review");

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ checked: results.length, critical, review, results }, null, 2));
  } else {
    console.log("\n  Trial-status watchdog");
    console.log("  ─────────────────────────");
    console.log(`  Studies listed        ${trials.length}`);
    console.log(`  With an NCT id        ${checkable.length}`);
    console.log(`  Critical mismatches   ${critical.length}`);
    console.log(`  Needs review          ${review.length}\n`);
    for (const r of results) {
      const mark = r.level === "critical" ? "⛔" : r.level === "review" ? "⚠️ " : "· ";
      console.log(`  ${mark} ${r.name.padEnd(34)} ${r.message}`);
    }
    console.log();
  }

  // Non-zero exit so a scheduled job surfaces a real problem loudly.
  if (critical.length) process.exitCode = 1;
}

if (process.argv[1] && process.argv[1].endsWith("trial-watchdog.mjs")) main();
