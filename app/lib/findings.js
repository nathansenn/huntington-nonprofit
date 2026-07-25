// Open-research "findings" — plain-language summaries produced with AI research
// assistance and human editing, grounded in primary sources.
//
// Every finding follows the same scientific record structure:
//   tested      — what we actually examined
//   results     — what we actually found (accurate, including negatives)
//   prediction  — what we now believe a specific next test will show
//   status      — open / confirmed / refuted  (we score our own predictions)
//
// These are PRELIMINARY and NOT clinically reviewed or medical advice.

export const findingsMeta = {
  method:
    "Produced with advanced AI research models and edited by a human. Each summary is grounded in the primary sources listed and links back to them.",
  reviewState: "Preliminary — human-edited, not yet reviewed by a medical expert.",
  license: "Creative Commons Attribution (CC BY 4.0) — reuse freely with credit.",
};

export const predictionStatusLabel = {
  open: { label: "Prediction open", cls: "tag-trial" },
  confirmed: { label: "Prediction confirmed", cls: "tag-clinic" },
  refuted: { label: "Prediction refuted", cls: "tag-paused" },
};

export const findings = [
  {
    slug: "drug-repurposing-search",
    title: "Can an existing drug be repurposed to slow HD?",
    date: "2026-07-24",
    tags: ["drug repurposing", "negative result", "safety"],
    summary:
      "Repurposing an already-approved drug would be the fastest possible route to a treatment. We searched systematically and checked every candidate adversarially. The answer was no — and we're publishing that negative result in full.",
    tested: [
      "A — Approved and well-characterised drugs with a plausible mechanism for slowing somatic CAG expansion (the DNA mismatch-repair axis: MSH3, PMS1, MLH1, FAN1).",
      "B — Approved drugs already trialled in HD or with strong neuroprotection/proteostasis rationale (creatine, coenzyme Q10, minocycline, riluzole, cysteamine, laquinimod, pridopidine, metformin and others).",
    ],
    results: [
      "Of the candidates examined: 7 had already been tested in people with HD and failed, 3 had evidence too weak to support the claim, 2 were unsafe or impractical, 1 was mechanistically misattributed, and only 1 survived as plausible-but-untested.",
      "Failed in human HD trials: creatine (CREST-E, halted for futility), coenzyme Q10 (2CARE, stopped early), minocycline, riluzole, cysteamine (CYST-HD), laquinimod (LEGATO-HD), and pridopidine (PROOF-HD).",
      "The single most important cautionary result is branaplam: it hit its target and lowered mutant huntingtin in people, and was stopped anyway because most treated participants developed signs of peripheral nerve damage.",
      "The most-discussed repurposing idea online — risdiplam, an approved drug for spinal muscular atrophy — does not survive. Reaching the concentration needed to affect its HD-relevant target would require roughly ten times the approved exposure, against an animal retinal-toxicity margin at about one times that dose, in the same chemical class as branaplam.",
      "What survived is preclinical only: a slipped-DNA-binding molecule (naphthyridine-azaquinolone) that made repeats actually CONTRACT in mice — but only when infused directly into the brain.",
    ],
    prediction: {
      test: "Give a peripherally-dosed (oral or IV) analogue of naphthyridine-azaquinolone chronically to HD knock-in mice, then measure the striatal CAG tract by long-read sequencing.",
      expect:
        "Delivery — not mechanism — will be the failure point. We predict measurable repeat contraction only if brain exposure clears the concentration that worked when infused directly; we expect the first peripheral analogues to fall short of it. A clean contraction result would be a genuinely important finding.",
    },
    status: "open",
    honestNote:
      "None of these is a treatment. None should be taken for HD. If someone offers to sell you one, it is a scam.",
    sources: [
      { text: "CREST-E creatine trial — halted for futility (Neurology, 2017)", url: "https://pubmed.ncbi.nlm.nih.gov/28202700/" },
      { text: "2CARE coenzyme Q10 trial — stopped early for futility (Neurology, 2017)", url: "https://pubmed.ncbi.nlm.nih.gov/28821652/" },
      { text: "PROOF-HD pridopidine Phase 3 — missed endpoints (Nature Medicine, 2025)", url: "https://www.nature.com/articles/s41591-025-03920-3" },
      { text: "Naphthyridine-azaquinolone induces repeat contractions in mice (Nature Genetics, 2020)", url: "https://www.nature.com/articles/s41588-019-0575-8" },
    ],
  },
  {
    slug: "stress-testing-our-own-models",
    title: "We modelled two routes to a cure — then tried to break our own models",
    date: "2026-06-28",
    tags: ["method", "open science", "self-correction"],
    summary:
      "We built two computational models of how HD might be stopped, then ran them through an adversarial review designed to destroy them. One broke. Here is the accurate result and the correction.",
    tested: [
      "A — A model of slowing somatic expansion: if you reduce MSH3 (the protein that drives the CAG repeat's growth), how much later would symptoms begin?",
      "B — An optimiser for silently re-inserting the natural 'brake' into the repeat by base editing (CAG→CAA, which leaves the protein unchanged), to find the fewest edits that make the repeat stable.",
    ],
    results: [
      "Model A's DIRECTION held — human genetics does support that slowing the repeat's growth delays onset — but its MAGNITUDE was wrong. It predicted decades of delay from partial MSH3 reduction. People who actually carry expansion-slowing gene variants have onset delayed by roughly one to six years. We over-predicted by about ten- to twenty-fold, and we corrected it publicly.",
      "Two further weaknesses were confirmed: what looked like a robustness result (the model being insensitive to the uncertain ~150-repeat toxicity threshold) was an artefact of how we calibrated it; and the dose-response curve was fitted to only three mouse data points, which cannot pin it down — equally valid fits differ about sevenfold.",
      "Model B's mathematics held up — the optimiser was verified optimal against brute force. Its finding: the bottleneck for interruption editing is not the editing chemistry but PAM access. A standard editor cannot reach inside the repeat and therefore cannot bring an allele below the HD threshold at any number of edits.",
      "Model B's biological ceilings are real and unsolved: many edits multiply the risk of an accidental stop codon (which would create the toxic fragment HD is about), a pure-repeat guide risks editing other polyQ genes, and delivery reaches at best about half of the vulnerable neurons.",
    ],
    prediction: {
      test: "Use a PAM-flexible base editor (SpG/SpRY class) with a flank-anchored guide to place a single interior CAA interruption in a patient-derived HD allele.",
      expect:
        "The longest uninterrupted CAG run drops below the disease threshold with one interior edit — where a standard NGG editor plateaus above it regardless of budget. We also predict the practical limit will be off-target and stop-codon risk, not the number of edits achievable.",
    },
    status: "open",
    honestNote:
      "A model that 'predicts a cure' is a hypothesis to test, never a promise. The magnitude question — how many years, or whether onset is prevented at all — has never been tested in a person.",
    sources: [
      { text: "Flower et al. — MSH3 variant delays HD onset ~1 year (Brain, 2019)", url: "https://pubmed.ncbi.nlm.nih.gov/31504240/" },
      { text: "GeM-HD Consortium — DNA-repair modifiers of HD onset (Cell, 2019)", url: "https://pubmed.ncbi.nlm.nih.gov/31398342/" },
      { text: "Langbehn et al. — CAG length and age-of-onset model (Clin Genet, 2004)", url: "https://pubmed.ncbi.nlm.nih.gov/15025718/" },
    ],
  },
  {
    slug: "does-lowering-huntingtin-help",
    title: "Does lowering the huntingtin protein actually help patients?",
    date: "2026-07-24",
    tags: ["pipeline", "therapies", "prediction resolved"],
    summary:
      "The dominant HD strategy has been to lower the harmful protein. We examined whether protein-lowering reliably translates into patient benefit — and predicted it would not, on its own. In July 2026 that prediction was answered.",
    tested: [
      "A — Every clinical-stage huntingtin-lowering programme and what each actually demonstrated: AMT-130, votoplam, tominersen, WVE-003, ION993, SKY-0515.",
      "B — Whether reported effects were clinical benefits or biomarker movements, and how each was controlled (randomised placebo vs. external comparison group).",
    ],
    results: [
      "There is still no cure and no approved therapy that slows HD. Approved medicines treat symptoms such as chorea only.",
      "AMT-130 remains the furthest along: roughly 75% slowing of decline on a composite clinical scale at three years — but measured against an external natural-history group rather than a randomised placebo, in a small early study, and not approved. A planned regulatory filing is not an approval.",
      "CONFIRMED, July 2026: Roche reported that tominersen lowered mutant huntingtin AND lowered a marker of nerve damage — and did NOT slow the disease. Roche exited the programme, and separately discontinued ION993 after animal findings ruled out long-term dosing.",
      "This directly validates the caution we published: a moving biomarker is not a patient benefit. Several drugs have now hit their molecular target in humans without helping people.",
    ],
    prediction: {
      test: "The randomised, placebo-controlled Phase 3 of votoplam (INVEST-HD, ~770 participants, reading out around 2030).",
      expect:
        "This is the first properly randomised test of oral huntingtin-lowering at scale. Based on the tominersen result, we predict protein-lowering alone produces at most a modest clinical effect, and that the size of any benefit will depend on treating earlier than these trials currently enrol. We expect combination with expansion-slowing to matter more than deeper lowering.",
    },
    status: "open",
    honestNote:
      "Registry listings can lag behind reality — POINT-HD was still listed as recruiting after it was discontinued. Always confirm a study's status with its team.",
    sources: [
      { text: "uniQure — AMT-130 accelerated approval pathway (June 2026)", url: "https://www.globenewswire.com/news-release/2026/06/17/3313322/0/en/uniqure-announces-plan-for-bla-submission-for-amt-130-in-huntington-s-disease.html" },
      { text: "Roche ends two HD programmes after disappointing results (HDBuzz, July 2026)", url: "https://en.hdbuzz.net/roche-ends-two-huntingtons-disease-drug-programmes-after-disappointing-results/" },
      { text: "INVEST-HD Phase 3 (ClinicalTrials.gov)", url: "https://clinicaltrials.gov/study/NCT07326709" },
    ],
  },
  {
    slug: "the-somatic-expansion-clock",
    title: "Is the repeat's ongoing growth the real driver of HD?",
    date: "2026-06-28",
    tags: ["somatic expansion", "mechanism", "biomarkers"],
    summary:
      "The most important shift in HD research: the disease may be driven not by the repeat you inherit, but by the repeat's continued growth inside neurons over a lifetime. We examined how solid that case is.",
    tested: [
      "A — The evidence that the CAG repeat expands somatically inside vulnerable neurons and that a threshold (~150 copies) precedes cell failure.",
      "B — Whether the genes controlling that growth (MSH3, PMS1, FAN1) genuinely modify when symptoms begin in people.",
    ],
    results: [
      "The human genetics is strong and reproducible: DNA-repair genes shift age of onset independently of the inherited repeat length. MSH3 and PMS1 speed the repeat's growth and bring onset earlier; FAN1 slows it and delays onset.",
      "The ~150-repeat toxicity threshold comes from a single landmark 2025 single-cell study. It is compelling and consistent with the genetics, but has not yet been independently replicated — we hold it loosely.",
      "The effect size of natural modifiers is modest: roughly one to six years of onset shift, not decades. This is the number that corrected our own model.",
      "Critically, no drug that slows somatic expansion has ever been tested in a person. Every MSH3 and PMS1 programme remains preclinical; the only clinical-stage asset with an expansion-related mechanism is SKY-0515, which also lowers huntingtin.",
    ],
    prediction: {
      test: "A biomarker-anchored trial in premanifest carriers that measures the somatic expansion rate in blood alongside neurofilament light and caudate atrophy — ideally dose-ranging, so benefit can be tested against the degree of expansion-slowing achieved.",
      expect:
        "Expansion rate will fall measurably in treated participants (target engagement is the easy part). The real question is whether neurodegeneration slows in PROPORTION to it. We predict a positive but smaller-than-hoped correlation, and that a 3-year study will answer the biomarker question while leaving the clinical-benefit question to a long-term extension.",
    },
    status: "open",
    honestNote:
      "This is the best-supported direction in HD research today — and it is still an unproven premise in humans. Five of the leading strategies depend on it being true.",
    sources: [
      { text: "Handsaker et al. — somatic expansion drives neurodegeneration (Cell, 2025)", url: "https://www.cell.com/cell/fulltext/S0092-8674(24)01379-5" },
      { text: "Somatic CAG expansion measurable in blood, decades before onset (Nature Medicine, 2025)", url: "https://www.nature.com/articles/s41591-024-03424-6" },
      { text: "GeM-HD Consortium — modifiers of HD onset (Cell, 2019)", url: "https://pubmed.ncbi.nlm.nih.gov/31398342/" },
    ],
  },
];

// Illustrative donation-impact tiers. NOT a live donation system — these are
// estimates tied to real 2026 AI research costs, shown to convey scale.
export const impactTiers = [
  {
    name: "Spark",
    amount: "$10",
    blurb: "Roughly one automated literature-review run — an AI agent reads and summarizes recent HD papers, posted openly.",
  },
  {
    name: "Inquiry",
    amount: "$50",
    blurb: "About one full multi-step research run: an AI agent forms a question, searches the literature, reasons it through, and drafts a finding for human review.",
  },
  {
    name: "Sustained",
    amount: "$250",
    blurb: "Helps cover roughly a week of the research pipeline running, with all outputs published for everyone.",
  },
  {
    name: "Patron",
    amount: "$1,000+",
    blurb: "Supports about a month of continuous AI research plus the human review time that keeps findings honest.",
  },
];

export const openSciencePledge = [
  "Open access: every finding is free to read here — no paywall, no signup.",
  "Open license: written outputs are released under Creative Commons Attribution (CC BY 4.0); reuse them with credit.",
  "Open methods: we publish the models, sources, and inputs behind each finding so others can check our work.",
  "Plain language: every finding includes an everyday-language summary for the HD community.",
  "Falsifiable predictions: each finding ends with a specific prediction, so we can be proven wrong in public.",
];
