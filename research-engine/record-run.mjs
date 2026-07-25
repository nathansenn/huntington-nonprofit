#!/usr/bin/env node
/**
 * Append a completed research run to the operations log.
 *
 * Every automated run should be recorded, including the ones that found
 * nothing — an honest log of "no material change this week" is what makes the
 * productive runs believable, and it is what lets credits.mjs detect a cadence
 * that has become wasteful.
 *
 * Usage:
 *   node research-engine/record-run.mjs --workflow hd-surveillance \
 *     --tokens 412000 --trigger scheduled \
 *     --summary "Swept literature and registries; no material change." \
 *     --verified 0 --corrections 0 --findings 0 --scored 0 --safety 0
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const logPath = join(here, "log", "runs.json");

function arg(name, fallback = undefined) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1 || i === process.argv.length - 1) return fallback;
  return process.argv[i + 1];
}

export function appendRun(entry, path = logPath) {
  const doc = existsSync(path)
    ? JSON.parse(readFileSync(path, "utf8"))
    : { runs: [] };
  if (doc.runs.some((r) => r.id === entry.id)) {
    throw new Error(`run id already logged: ${entry.id}`);
  }
  doc.runs.push(entry);
  writeFileSync(path, JSON.stringify(doc, null, 2) + "\n");
  return entry;
}

function main() {
  const workflow = arg("workflow");
  if (!workflow) {
    console.error("--workflow is required");
    process.exitCode = 1;
    return;
  }
  const date = arg("date", new Date().toISOString().slice(0, 10));
  const n = (v) => Number(v || 0);

  const entry = {
    id: arg("id", `${date}-${workflow}-${Math.random().toString(36).slice(2, 7)}`),
    date,
    workflow,
    trigger: arg("trigger", "scheduled"),
    tokens: n(arg("tokens")),
    summary: arg("summary", "(no summary provided)"),
    outputs: {
      verifiedChanges: n(arg("verified")),
      siteCorrections: n(arg("corrections")),
      findingsPublished: n(arg("findings")),
      predictionsScored: n(arg("scored")),
      safetyIssuesCaught: n(arg("safety")),
    },
  };

  appendRun(entry);
  console.log(`logged run ${entry.id}`);
}

if (process.argv[1] && process.argv[1].endsWith("record-run.mjs")) main();
