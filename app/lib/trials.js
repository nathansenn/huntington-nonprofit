// HD studies for the family-facing trial finder.
// INFORMATION ONLY — not medical advice, not a complete registry, and not an
// eligibility determination. Only a study team can confirm eligibility.
//
// Verified against the ClinicalTrials.gov API and primary sources, July 2026.
// IMPORTANT: registry status can be STALE. Roche discontinued tominersen
// (GENERATION HD2) and RG6496/ION993 (POINT-HD) in July 2026 — those are
// deliberately listed under `stoppedPrograms` and NOT offered as options.

export const trialsUpdated = "July 2026";

export const trialFilters = [
  {
    key: "situation",
    label: "Who is this for?",
    options: [
      { value: "diagnosed", label: "Someone diagnosed with HD" },
      { value: "genepositive", label: "Gene-positive, no symptoms yet" },
      { value: "atrisk", label: "At risk, not tested (parent has/had HD)" },
      { value: "family", label: "A family member / caregiver" },
    ],
  },
  {
    key: "stage",
    label: "If diagnosed, roughly what stage?",
    options: [
      { value: "premanifest", label: "No symptoms yet" },
      { value: "early", label: "Early symptoms, still independent" },
      { value: "mid", label: "Moderate / later stage" },
    ],
  },
  {
    key: "age",
    label: "Age group",
    options: [
      { value: "adult", label: "Adult (18+)" },
      { value: "under18", label: "Child or teen (under 18)" },
    ],
  },
];

export const trials = [
  // ---------- Open to people WITHOUT a genetic test result ----------
  {
    id: "enroll-hd",
    name: "Enroll-HD",
    sponsor: "CHDI Foundation · global observational study",
    what: "The largest HD research study in the world. It doesn't test a drug — participants attend a yearly visit, and the data underpin nearly every HD trial. It's also the most common doorway into other studies.",
    eligibility:
      "Adults 18+. Open to people with HD, gene-positive people without symptoms, at-risk relatives who have NOT had a genetic test, gene-negative family members, and family/community controls. A genetic test is not required.",
    situations: ["diagnosed", "genepositive", "atrisk", "family"],
    stages: [],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-clinic",
    url: "https://clinicaltrials.gov/study/NCT01574053",
  },
  {
    id: "change-hd",
    name: "ChANGE-HD (children & young adults)",
    sponsor: "University of Iowa and partner sites · observational",
    what: "Studies brain and behavioural development in young people at risk for HD, using MRI and thinking/movement assessments. One of the very few studies that includes children.",
    eligibility:
      "Ages 6–30 who are at risk for HD. Observational — no study drug. Sites include Iowa, UT Houston, Penn/CHOP, UC Davis and Columbia.",
    situations: ["atrisk", "genepositive", "family"],
    stages: [],
    includesMinors: true,
    statusLabel: "Enrolling",
    tagClass: "tag-clinic",
    url: "https://psychiatry.medicine.uiowa.edu/research/change-hd",
  },
  {
    id: "hdclarity",
    name: "HDClarity",
    sponsor: "Multi-site · spinal fluid collection study",
    what: "Collects cerebrospinal fluid (via lumbar puncture) to find and validate biomarkers. Unglamorous but foundational — biomarkers are how future trials will measure whether a drug is working.",
    eligibility:
      "Adults 18–75 (controls/premanifest) or 21–75 (with symptoms); participants generally must already be in Enroll-HD. Notably, young people aged 11+ with juvenile-onset HD may take part with parental consent.",
    situations: ["diagnosed", "genepositive", "family"],
    stages: ["premanifest", "early", "mid"],
    includesMinors: true,
    statusLabel: "Recruiting",
    tagClass: "tag-clinic",
    url: "https://clinicaltrials.gov/study/NCT02855476",
  },
  {
    id: "join-hd",
    name: "JOIN-HD (juvenile HD registry)",
    sponsor: "HDYO · international registry",
    what: "A registry for young people affected by juvenile-onset HD and their families — a form of the disease that has been badly under-studied.",
    eligibility:
      "People with juvenile-onset HD, people who had symptoms before age 21, and current or bereaved caregivers. Note: the platform has been showing pre-enrolment status — check the site for current availability.",
    situations: ["diagnosed", "atrisk", "family"],
    stages: [],
    includesMinors: true,
    statusLabel: "Check status",
    tagClass: "tag-preclin",
    url: "https://join-hd.org/about/",
  },
  {
    id: "hdyo",
    name: "HDYO — support for young people",
    sponsor: "Huntington's Disease Youth Organization",
    what: "Not a study, but the best first stop for any child, teenager or young adult in an HD family: age-appropriate explanations, community, and one-to-one support.",
    eligibility: "Any young person affected by HD, anywhere in the world, and their families.",
    situations: ["diagnosed", "genepositive", "atrisk", "family"],
    stages: [],
    includesMinors: true,
    statusLabel: "Always open",
    tagClass: "tag-clinic",
    url: "https://www.hdyo.org/",
  },
  {
    id: "lead-hd",
    name: "LEAD-HD",
    sponsor: "Huntington Study Group · remote survey study",
    what: "An online, remote study — no travel required. Participants complete surveys about living with HD.",
    eligibility:
      "US residents 18+, with a self-reported HD diagnosis or gene-positive prodromal status, able to walk independently, English-speaking.",
    situations: ["diagnosed", "genepositive"],
    stages: ["premanifest", "early", "mid"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-clinic",
    url: "https://clinicaltrials.gov/study/NCT06475898",
  },

  // ---------- Drug / therapy trials (genetic test almost always required) ----------
  {
    id: "invest-hd",
    name: "INVEST-HD (votoplam)",
    sponsor: "Novartis · Phase 3",
    what: "A large randomised, placebo-controlled trial of votoplam, an oral drug designed to lower the huntingtin protein. The kind of rigorous study that can actually confirm whether a treatment slows HD.",
    eligibility:
      "Ambulatory adults 21–70 with a confirmed genetic test (CAG 40+) and very early symptoms while still fully functional. People without symptoms are not eligible. Excludes prior gene therapy or cell transplant. Sites in many countries.",
    situations: ["diagnosed"],
    stages: ["early"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT07326709",
  },
  {
    id: "falcon-hd",
    name: "FALCON-HD (SKY-0515)",
    sponsor: "Skyhawk Therapeutics · Phase 2/3",
    what: "Tests an oral drug that lowers both the huntingtin protein and PMS1 — a gene that helps drive the CAG repeat's growth. One of the first trials aimed at the somatic-expansion mechanism.",
    eligibility:
      "Adults 25+ with a confirmed genetic test (CAG 40+) and early-to-moderate symptoms. Checked against the registry in July 2026: of 19 listed sites, 9 are recruiting — 5 in Argentina, 2 in Georgia (the country, not the US state), 1 in Brazil, 1 in Chile. The single Canadian site has not opened yet. In July 2026 regulators accepted applications to open the trial in the US, Canada and the UK — that is permission to run a trial, not approval of a drug, and sites are not open yet. If you are in the US, Canada or the UK, don't assume it's closed to you: ask via the study's registry contact or an HD specialist centre. The earlier Australia/New Zealand study has finished enrolling.",
    situations: ["diagnosed"],
    stages: ["early", "mid"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT07378644",
  },
  {
    id: "spk-10001",
    name: "SPK-10001 gene therapy",
    sponsor: "Roche / Spark · Phase 1/2",
    what: "A one-time gene therapy delivered directly into the brain by neurosurgery, designed to lower huntingtin. This program is continuing despite Roche stopping two other HD programs in 2026.",
    eligibility:
      "Adults 25–65, confirmed CAG 40+, at an early disease stage with defined imaging and function thresholds. Requires brain surgery. Excludes anyone who has had previous huntingtin-lowering therapy. United States only.",
    situations: ["diagnosed"],
    stages: ["early"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT06826612",
  },
  {
    id: "regen4hd",
    name: "REGEN4HD (neural stem cells)",
    sponsor: "UC Irvine · Phase 1b/2a",
    what: "The first pluripotent stem-cell-derived therapy for HD to reach people — cells implanted into the brain region HD attacks. A small safety study; no benefit has been shown yet.",
    eligibility:
      "21 participants, adults 18–65 with genetically confirmed HD, able to undergo neurosurgery, MRI and lumbar puncture. Single site: University of California, Irvine.",
    situations: ["diagnosed"],
    stages: ["early"],
    includesMinors: false,
    statusLabel: "Recruiting · single site",
    tagClass: "tag-preclin",
    url: "https://clinicaltrials.gov/study/NCT07451613",
  },
  {
    id: "aln-htt02",
    name: "ALN-HTT02",
    sponsor: "Alnylam · Phase 1",
    what: "An early safety study of a huntingtin-lowering therapy given into the spinal fluid.",
    eligibility:
      "Adults 25–70 with HD at a moderate stage (HD-ISS Stage 2 or early Stage 3). Sites in Canada, Germany and the UK.",
    situations: ["diagnosed"],
    stages: ["early", "mid"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT06585449",
  },
  {
    id: "vo659",
    name: "VO659",
    sponsor: "Vico Therapeutics · Phase 1/2a",
    what: "An open-label early study of a spinal-fluid-delivered therapy, covering HD alongside two forms of ataxia.",
    eligibility:
      "Adults 25–60; the HD group requires early manifest disease with defined function scores. Sites in Denmark, France, Germany, Israel, the Netherlands and the UK.",
    situations: ["diagnosed"],
    stages: ["early"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT05822908",
  },
  {
    id: "srp-1005",
    name: "SRP-1005",
    sponsor: "Sarepta · Phase 1",
    what: "A first-in-human safety study of a new huntingtin-targeting therapy.",
    eligibility:
      "Adults 21–70, confirmed CAG 40+, at a moderate stage. Currently New Zealand only.",
    situations: ["diagnosed"],
    stages: ["early", "mid"],
    includesMinors: false,
    statusLabel: "Recruiting",
    tagClass: "tag-trial",
    url: "https://clinicaltrials.gov/study/NCT07536061",
  },
  {
    id: "precise-hd",
    name: "PRECISE-HD (pridopidine)",
    sponsor: "Prilenia / Ferrer · Phase 3",
    what: "A second, confirmatory Phase 3 of pridopidine — a drug whose first Phase 3 (PROOF-HD) missed its goals in 2025 and was declined by European regulators. This trial tests a narrower idea taken from re-analysing that failed trial: that people not taking antidopaminergic medication may have fared better. That is a hypothesis formed after the results were known, not an established benefit — most such subgroups don't hold up. It is, however, a proper randomised placebo-controlled test of it.",
    eligibility:
      "Adults with early-to-mid HD who are NOT taking antidopaminergic medication (a strict requirement — do not stop any medication to qualify; that is a decision for your own doctor). About 400 participants, 52 weeks against placebo. The sponsor announced in July 2026 that US recruitment had begun, but as of our July 27, 2026 registry check the official record still reads “not yet recruiting”, lists no sites at all, and has not been updated since June 2, 2026. Treat the sponsor announcement and the registry as disagreeing, and ask before you travel. The only listed contact is the sponsor’s medical-information line (MedInfo@prilenia.com) — an HD specialist centre is usually the better first call.",
    situations: ["diagnosed"],
    stages: ["early", "mid"],
    includesMinors: false,
    statusLabel: "Sponsor says recruiting · no sites listed yet",
    tagClass: "tag-preclin",
    url: "https://clinicaltrials.gov/study/NCT07609108",
  },
  {
    id: "amt-130",
    name: "AMT-130",
    sponsor: "uniQure · Phase 1/2 (closed to new participants)",
    what: "A one-time gene therapy and the furthest-along disease-modifying candidate. In June 2026 the FDA agreed its 3-year data could support an accelerated-approval application. A planned filing is not an approval.",
    eligibility:
      "The trial is active but NOT recruiting — closed to new participants — and there is no expanded-access program listed. It is not available outside the closed study. An HD specialist can tell you if that ever changes.",
    situations: ["diagnosed"],
    stages: ["early"],
    includesMinors: false,
    statusLabel: "Closed to new participants",
    tagClass: "tag-paused",
    url: "https://clinicaltrials.gov/study/NCT04120493",
  },
];

// Shown on the page so families are not sent toward dead programs — registry
// listings can lag behind a sponsor's decision to stop.
export const stoppedPrograms = [
  {
    name: "Tominersen (GENERATION HD2)",
    note: "Roche reported in July 2026 that it lowered mutant huntingtin and a marker of nerve damage but did NOT slow disease progression, and has exited the program. A powerful reminder that moving a biomarker is not the same as helping a person.",
  },
  {
    name: "RG6496 / ION993 (POINT-HD)",
    note: "Roche discontinued this program in July 2026 because of animal findings that ruled out long-term dosing. Some registry pages may still show it as recruiting — that listing is out of date.",
  },
];
