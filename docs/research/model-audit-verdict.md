# Adversarial Panel Verdict on the HD Cure Models
### 10 scientists · 6 debates · 12-test battery · benchmarked against the literature
**Huntington Family Hope Foundation · 2026-06-28**

**Bottom line: the direction survived; the magnitude broke.** A panel of ten expert lenses, six for/against debates, and a runnable test battery stress-tested the two models I built. The mechanism they rest on is real and human-genetics-supported — but **every quantitative "how much / prevention-within-a-lifespan" claim failed**, and I'm retracting that optimism here. This supersedes the more hopeful magnitude framing in my earlier "roads to a cure" note. That is the exercise working exactly as it should.

---

## Test battery results (I ran every runnable test)

| Test | Verdict | What it showed |
|---|---|---|
| A7 · Langbehn baseline | ✅ PASS | Onset baseline reproduces published values (±3 yr). |
| B6 · Optimizer optimality | ✅ PASS | Interruption-editing solver is **provably optimal** (greedy = brute force). The math is sound. |
| A2 · Proportionality | ⚠️ PASS *(confirms critique)* | The "dose→delay" curve is a **definitional restatement** of the dose-response, not an independent prediction. |
| **A1 · Magnitude vs reality** | ❌ **BREAK** | Real human MSH3/FAN1 modifiers shift onset **~1–6 years**; the model predicts **52–81 years** at the 41–50% knockdown drugs target — a **~10–20× over-prediction**. |
| A3 · Threshold "robustness" | ❌ BREAK | The "threshold doesn't matter (index 0.00)" result was a **calibration artifact**. Computed mechanistically, the threshold *does* change the delay. |
| A4 · Juvenile CAG | ❌ BREAK | Langbehn saturates at ~21.5 yr; CAG 120 and 180 give identical output — non-physical for childhood-onset HD. |
| A5 · Dose-response identifiability | ❌ BREAK | 3 mouse points can't pin the curve; predicted delay at 75% knockdown spans **75–549 yr (7×)** across equally-valid fits. |
| A6 · Stochastic "confirmation" | 🏳️ CONCEDE | My per-neuron simulation reuses the same rescaling — **not** independent evidence. |
| B1 · STOP-codon risk | ❌ BREAK | 22 silent edits → **2–20% of alleles acquire a truncating `CAG→TAG` stop**, which *manufactures* the toxic HD fragment. |
| B2 · polyQ off-targets | ❌ BREAK | A pure-CAG guide risks stop-generating edits in AR (SBMA), TBP/ATXN (ataxia), and the healthy HTT allele. |
| B3 · Delivery ceiling | ❌ BREAK | Best AAV reaches ~47% of neurons; realistically **~13–30%** get de-fanged — mosaic rescue, **not** prevention. |
| B4 · Instability proxy | ❌ BREAK | The proxy can't be linearly scaled — extrapolating the interruption effect implies an absurd ~195 yr benefit. |

---

## What SURVIVED (worth building on)

1. **The direction is real.** That slowing somatic CAG expansion should push onset *later*, and that re-inserting interruptions stabilizes the repeat, is supported by human modifier genetics (GeM-HD) and — for editing — **replicated wet-lab results** (Lee lab *eLife* 2023; *Nature Genetics* 2025). Debate verdict on the core claim: **holds, with caveats.**
2. **The interruption-editing optimizer is provably correct**, and its central structural finding stands: standard `NGG` editors are locked out of the repeat interior; PAM-flexible editors are the enabling technology.
3. **The Langbehn onset baseline is accurate.**

## What BROKE (and is now retracted)

- **"Partial MSH3 knockdown started early prevents onset within a lifespan."** Refuted by the natural-experiment benchmark: the human MSH3 low-expression allele delays onset ~1 year (Flower 2019), not decades. The model over-predicts by 10–20×, because its dose→delay relationship is a built-in identity, not a mechanistic result.
- **"The prediction is robust to the uncertain 150 threshold."** A calibration artifact — withdrawn.
- **"A few silent edits cleanly de-fang the allele."** The optimizer math is right, but biology defeats the therapeutic optimism: STOP-codon risk multiplies with edit count, off-target polyQ genes are exposed, delivery caps rescue at ~30% mosaic, and `CAG→CAA` isn't biologically silent (it alters RAN translation / RNA foci).

## The six debates, in one line each

1. Slowing expansion delays onset — **holds, with caveats** (no human interventional evidence).
2. Threshold-insensitivity is robust — **weakened** (calibration artifact).
3. Mouse→human dose-response is trustworthy — **holds directionally, magnitude overfit.**
4. Partial MSH3 knockdown from childhood meaningfully delays onset — **holds directionally; decade-scale magnitude refuted.**
5. PAM-flexible editing crosses the HD threshold with few edits — **holds for the inherited length; fails if the target is the expanded ~150 species.**
6. Combination = the near-term route to a *cure* — **weakened (high confidence):** tominersen lowered mutant protein ~40% and was *halted for harm* — lowering ≠ benefit, and "cure" is unearned.

---

## The corrected, honest conclusion

These models are **experiment-prioritization tools, not cure predictors.** Their honest output is: the somatic-expansion axis is the field's best-supported *direction*, and the decisive test is unchanged — **a randomized, biomarker-anchored premanifest trial of an expansion-lowering agent, measuring whether reduced expansion produces a *proportional* clinical benefit.** Until that reads out, any specific number of "years gained" — including the ones my earlier model produced — is unsupported. The most valuable thing this whole exercise did was prove that to ourselves, rigorously, before anyone put it in front of a family as hope.

*All tests are reproducible (`hd_tests.py`, `hd_model.py`, `hd_edit_design.py`). Benchmarks: Langbehn 2004; Kaplan/Yang-lab mouse Msh3 (Cell 2025); Flower et al. Brain 2019; Wright/Ciosi Genet Med 2020; uniQure/PTC/Skyhawk/Roche releases; Spronck et al. NAR 2020.*

*Benchmark note for the website: the auditor flagged the votoplam "~52%" figure on the science page as likely overstated vs published PIVOT-HD data (CSF mutant-HTT ~43% at 10 mg) — worth reconciling.*
