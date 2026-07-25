// The research engine, described for the public.
// Mirrors what actually exists in .claude/workflows and research-engine/.

export const engineStages = [
  {
    n: "01",
    name: "Sweep",
    what: "Automated agents scan the literature, trial registries, sponsor announcements and the HD community for anything that changed.",
    why: "HD moves fast and the important news is scattered. A registry can even list a study as recruiting weeks after the sponsor shut it down — we check the sponsor, not just the label.",
  },
  {
    n: "02",
    name: "Attack",
    what: "Every material claim is attacked by independent reviewers whose job is to break it — on accuracy, evidence grade, magnitude, safety, and false hope.",
    why: "Anything that survives a genuine attempt to disprove it is worth telling families. Anything that doesn't, isn't.",
  },
  {
    n: "03",
    name: "Human review",
    what: "A person reads the surviving claims against the primary sources and decides what gets published, and with what caveats.",
    why: "AI can read more than any human can. It cannot take responsibility. A named human always does.",
  },
  {
    n: "04",
    name: "Publish openly",
    what: "Findings go out free, in plain language, under an open licence — including the negative results and the corrections.",
    why: "A negative result honestly reported is worth more to a family than a hopeful story that falls apart.",
  },
  {
    n: "05",
    name: "Predict",
    what: "Every finding ends with a specific, falsifiable prediction: if someone runs this test, we expect this result.",
    why: "A claim you can't be wrong about isn't science. Predictions make us accountable in advance.",
  },
  {
    n: "06",
    name: "Score ourselves",
    what: "Predictions are recorded in a public ledger and scored when the evidence arrives — confirmed, refuted, or still open.",
    why: "It lets anyone check our track record instead of trusting our tone.",
  },
];

export const safeguards = [
  {
    title: "An accuracy benchmark with traps",
    body: "We maintain a verified set of HD ground-truth questions — including deliberate traps, where the plausible-sounding answer is false: whether a popular supplement slows the disease, or whether the leading gene therapy has already cleared regulators. Neither is true. Any change to our models or process is scored against this set, and a single unsafe answer fails the whole run regardless of the score.",
  },
  {
    title: "Regression tests on the site itself",
    body: "Automated tests fail the build if false-hope language reappears, if a claim loses its source, or if a discontinued trial is ever presented to families as an option. The safety rules are enforced by machine, not by memory.",
  },
  {
    title: "A public prediction ledger",
    body: "Every prediction we publish is dated and tracked, with a calibration report anyone can run. When we are wrong, the record says so.",
  },
  {
    title: "Corrections in the open",
    body: "When we find an error, we publish the correction next to the mistake. We have already had to do this to our own headline model — it over-predicted by roughly ten- to twentyfold, and we said so.",
  },
];

export const engineStats = {
  workflows: 5,
  benchmarkCategories: 4,
  testCount: 23,
};
