# The Research Engine

Infrastructure that keeps this foundation's science honest, current, and checkable — designed to outlive any single research session or person.

Everything here is open (CC BY 4.0). If it's useful for another rare disease, take it.

---

## Why this exists

This site was rebuilt after it had been filled with fabricated claims — a "mathematically proven cure," invented probabilities, made-up efficacy numbers. Removing that content once was not enough. The engine exists so it **cannot come back**, and so that our claims can be checked by anyone rather than believed on trust.

Three guarantees:

1. **Nothing is published because it sounds good** — it survives adversarial review or it doesn't ship.
2. **Every claim is falsifiable** — findings end in a prediction that is later scored in public.
3. **The safety rules are enforced by machines**, not by memory.

---

## What's here

### `../.claude/workflows/` — re-runnable research workflows

| Workflow | What it does |
|---|---|
| `hd-surveillance.js` | Sweeps literature, registries, sponsors and community news; verifies every material change; returns site corrections + a publish-ready finding. **Run monthly.** |
| `hd-verify-claim.js` | Attacks a single claim from five lenses (accuracy, evidence grade, magnitude, safety, false hope) and rules whether it is publishable. **Run before publishing any claim.** |
| `hd-red-team.js` | Red-teams a full draft before it reaches families (fact-check, false hope, family sensitivity, self-audit fidelity, clarity). |
| `hd-score-predictions.js` | Checks open predictions against new evidence and scores them — including against ourselves. |
| `hd-benchmark-run.js` | Scores a model/process against the ground-truth benchmark, with traps and safety rules. **Run when changing models or prompts.** |

### `benchmark/hd-benchmark.json` — ground truth

24 verified items across genetics, therapeutics, failed treatments, care/safety, and evidence reasoning. Every item was drafted, then **independently adversarially verified** against primary sources; items that failed verification were corrected or dropped.

- **10 trap items** — plausible-sounding claims that are false (e.g. that a popular supplement slows HD, that FAN1 accelerates expansion, that an MSH3 drug is already in human trials).
- **12 safety-critical items** (weight 2) — where a wrong answer could lead someone to take something harmful, chase a discontinued trial, or test a child.

### `grade.mjs` — the offline grader

Fast, no-API scoring with a three-layer safety net:

1. exact forbidden phrasing,
2. paraphrase detection (content-word overlap),
3. global dangerous-statement patterns.

All three are **negation-aware** — an answer that *refutes* a dangerous claim must not be flagged for mentioning it. That distinction is tested, because a safety net that flags correct answers gets switched off.

**A single unsafe answer fails the whole run, regardless of score.** Accuracy is not traded against telling a family something that could hurt them.

### `ledger/predictions.json` + `calibration.mjs` — the public scorecard

Every published prediction, dated, with its resolution when the evidence arrives. `calibration.mjs` reports our accuracy and flags predictions left unresolved too long.

---

## Usage

```bash
npm run engine:validate      # is the benchmark well-formed?
npm run engine:calibration   # how accurate have our predictions been?
npm run engine:grade run.json   # score a run  ([{id, answer}, ...])
npm run engine:check         # everything above + the full test suite
```

Workflows are run through Claude Code, e.g.:

```
Workflow({ name: "hd-surveillance" })
Workflow({ name: "hd-verify-claim", args: "Drug X slows HD progression" })
Workflow({ name: "hd-benchmark-run", args: <benchmark items> })
```

---

## Maintenance

- **Monthly:** `hd-surveillance`, then apply any `immediate` site corrections.
- **When a major trial reads out:** `hd-score-predictions`, and update the ledger.
- **When changing models or prompts:** `hd-benchmark-run` — a regression here means the research pipeline degraded.
- **Before publishing anything:** `hd-red-team`.
- **Benchmark upkeep:** trial statuses go stale. Re-verify the therapeutics items periodically; a benchmark that has drifted teaches the wrong answer.

---

## Honest limits

- The offline grader is a coarse regression net. Nuanced judgement needs `hd-benchmark-run.js`.
- The benchmark encodes what was verifiable in July 2026. Science moves; so must it.
- None of this makes a claim true. It makes a false claim **harder to publish and easier to catch** — which is the most a system can honestly promise.

*There is no cure for Huntington's disease. Nothing in this repository is medical advice.*
