# Burning AI on Huntington's — where compute actually helps
### An honest agenda, built from everything we've researched
*Huntington Family Hope Foundation · working document, not medical advice*

**The honest frame first.** AI cannot cure HD by itself. It does not run a pipette, dose a mouse, or run a trial — and those are the steps that ultimately *prove* anything. What AI does is make the work *around* the experiment faster and smarter: reading everything, generating and filtering hypotheses, designing candidate molecules/edits, matching patients to trials, and analyzing data. So the goal isn't "compute → cure." It's: **use AI to hand real experimentalists better bets, help design better trials, and get families better care — now.** Everything below is sorted by that standard.

---

## Part 1 — Useful things we already produced (reuse these)

1. **A verified HD knowledge base** — mechanism (somatic expansion → ~150-CAG threshold), the DNA-repair engine (MSH3/PMS1 speed it, FAN1 brakes it), and a fully-sourced map of the whole therapy pipeline with honest status tags. *Already on the site; keep it living.*
2. **A ranked list of the 7 "roads to a cure"** plus the adversarial self-audit — so we know which direction is best-supported (the somatic-expansion clock) and which claims don't survive scrutiny.
3. **A concrete in-silico result with a real lever.** Our interruption-editing solver showed the bottleneck for CAG→CAA base editing isn't the chemistry — it's **PAM access inside the repeat**. The specific, testable design conclusion to hand a gene-editing lab: *invest in PAM-flexible editors + a flank-anchored guide strategy that reaches the repeat interior specifically*, and watch the STOP-codon / off-target / delivery ceilings we quantified.
4. **The decisive-experiment framing** — the one trial that would settle the field: a biomarker-anchored premanifest study measuring whether slowing the repeat's growth yields *proportional clinical benefit*.
5. **The single most valuable leftover — the open questions.** These *are* the research agenda:
   - Does slowing somatic expansion actually delay clinical onset in **humans**? (never tested)
   - What real expansion-rate reduction does a given MSH3/PMS1 drug achieve in **human** striatal neurons? (the true dose-response — ours was mouse-derived and overfit)
   - Is PMS1-lowering **additive or redundant** with MSH3-lowering? (epistasis)
   - Can FAN1 — the protective brake — be **activated** by a drug? (a hard, under-explored, high-upside target)
   - Does the ~150-CAG toxic threshold **replicate** outside one lab?
   - Can delivery reach **>45%** of striatal neurons? (the current ceiling caps every gene-therapy/editing approach)

---

## Part 2 — Where to actually spend the AI

### Tier 1 — Do now. Tractable, real value, low risk, mostly doable by a nonprofit.
- **Always-on literature & trial surveillance.** An agent that watches PubMed, bioRxiv, ClinicalTrials.gov, and CHDI/EHDN abstracts and turns them into structured, sourced, plain-language + technical updates. Keeps the community current and is exactly what the Anthropic grant funds. *(We've built the pipeline; the grant credits would run it continuously.)*
- **Trial-matching + family navigation.** An AI tool that takes a family's situation and surfaces the specific trials/registries (Enroll-HD, interventional studies) they're actually eligible for, and answers genetic-counseling-adjacent questions responsibly (with "see a counselor" guardrails). This is *better treatment via better access* — high human value, low risk, tractable today.
- **Drug-repurposing screening.** Use AI to screen already-approved drugs for MMR-modulating or neuroprotective activity — the fastest realistic path to a *better treatment*. (Every Cure, a grant partner, does exactly this; we could collaborate or mirror the approach.)
- **Grant / regulatory / protocol writing support.** The grant explicitly names "regulatory documentation." AI can help small labs and this foundation write grants, trial protocols, and IND-supporting docs — accelerating the whole ecosystem, not just us.

### Tier 2 — Real research value, but needs data access or a lab partner.
- **In-silico molecule & edit design.** Extend our editing work: allele-selective ASO/siRNA target design around HD SNPs, base-editor guide design using the flank-anchoring strategy, and genome-wide off-target prediction across the polyQ genes (ATXN1/2/3/7, TBP, AR). Produces candidate designs a lab can test.
- **Protein-structure–driven target discovery.** Use structure prediction (AlphaFold-class) + AI reasoning to model MSH3/MutSβ, PMS1, and especially **FAN1**, and hunt for druggable pockets — including allosteric *activator* sites for FAN1 (activation is the hard, high-upside problem no one has solved).
- **Mine existing datasets.** With research access to Enroll-HD, the GWAS modifier data, and single-cell HD atlases, AI-assisted analysis could surface new onset modifiers or blood/CSF expansion-rate correlates that sharpen the biomarker and the drug targets.
- **Trial design & biostatistics.** Help design the decisive premanifest biomarker trial — endpoint selection, power analysis, using the blood somatic-expansion ratio + NfL — so the field gets its answer faster and cheaper.

### Tier 3 — High-ceiling long shots (worth some compute, honest about odds).
- **FAN1-activator discovery** (generative chemistry toward a first-in-class brake-booster).
- **Novel combination modeling** across disease levels, *calibrated to human data this time*, to propose the least-redundant multi-target strategy.
- **Foundation-model target discovery** — letting large bio models propose entirely new intervention nodes we haven't considered, then hard-filtering with the adversarial-verification pipeline.

---

## Part 3 — The highest-leverage moves for *this* foundation

You are a family nonprofit, not a wet lab — so play to that. The three highest-leverage things:
1. **Win the Anthropic grant** ($50k Claude credits) and use it to run the **surveillance pipeline + trial-matching tool**. That's direct impact for families *now* and builds the credibility that attracts partners.
2. **Partner with one academic HD lab** and hand them two things for free: our **in-silico interruption-design brief** (with the PAM-flexible-editor lever) and the **open-questions list**. Labs are starved for well-scoped, well-reasoned hypotheses; that's exactly what AI + this foundation can supply.
3. **Fund the question, not the promise.** Publicly champion the one decisive trial — does slowing expansion delay onset in people — because that single result unlocks (or closes) five of the seven roads.

**What AI will *not* do**, and we should never imply it will: replace the mouse study, the safety data, the delivery problem, or the randomized trial. Its job is to make every one of those faster to reach and more likely to succeed.

---

*Next steps I can execute on request: (a) build the trial-matching / family-navigation tool; (b) turn the interruption-design brief + open-questions into a one-page "collaborate with us" packet for HD labs; (c) run an AI drug-repurposing pass and report candidates for a lab to check; (d) draft the biomarker-trial design outline. Say which and I'll start.*
