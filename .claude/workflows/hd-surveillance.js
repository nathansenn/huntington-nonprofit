export const meta = {
  name: 'hd-surveillance',
  description: 'Continuous HD research surveillance: sweep the literature, trials, and sponsor news; verify every change adversarially; return publish-ready findings and site corrections.',
  whenToUse: 'Run weekly/monthly to keep the site current. Also run before any grant application, publication, or press moment.',
  phases: [
    { title: 'Sweep', detail: 'parallel scan of literature, registries, sponsors, community' },
    { title: 'Verify', detail: 'adversarially verify each material change' },
    { title: 'Report', detail: 'publish-ready findings + required site corrections' },
  ],
}

const HONEST = `You serve the Huntington Family Hope Foundation, which REJECTS false hope. There is no cure for HD and no approved disease-slowing therapy. Cite primary sources (paper/registry/sponsor release + date + URL). Registry status labels can be STALE — a sponsor announcement beats a registry label. Never recommend that any patient take anything. Flag anything you cannot verify.`

const CHANGES = {
  type: 'object',
  required: ['changes'],
  properties: {
    changes: {
      type: 'array',
      items: {
        type: 'object',
        required: ['headline', 'whatChanged', 'evidenceLevel', 'materiality', 'source'],
        properties: {
          headline: { type: 'string' },
          whatChanged: { type: 'string' },
          evidenceLevel: { type: 'string', enum: ['established', 'clinical', 'preclinical', 'speculative'] },
          materiality: { type: 'string', enum: ['critical', 'notable', 'minor'], description: 'critical = site is now WRONG or a family could be misdirected' },
          affectsSite: { type: 'string', description: 'which page/claim this changes, if any' },
          source: { type: 'string' },
        },
      },
    },
  },
}

const LANES = [
  { key: 'trials', prompt: `TRIAL & REGULATORY STATUS. Check ClinicalTrials.gov (API) and sponsor newsrooms for every HD program: AMT-130/uniQure, votoplam/INVEST-HD, SKY-0515/FALCON-HD, WVE-003, SPK-10001, REGEN4HD, ALN-HTT02, VO659, SRP-1005, pridopidine/PRECISE-HD, plus any MSH3/PMS1 program entering clinic. Report: new results, status changes, DISCONTINUATIONS, regulatory decisions. Explicitly check whether any listed-as-recruiting study has actually been halted.` },
  { key: 'literature', prompt: `LITERATURE. Search PubMed/bioRxiv/medRxiv for HD papers in the last period on: somatic expansion, MSH3/PMS1/FAN1/MLH1, the ~150-repeat threshold and any REPLICATION of it, base/prime editing of the CAG tract, biomarkers (NfL, blood somatic-expansion ratio, HD-ISS), and juvenile HD. Prioritise anything that CONFIRMS or REFUTES current consensus.` },
  { key: 'safety', prompt: `SAFETY & MISINFORMATION. Look for: new safety signals in any HD program; supplements or repurposed drugs being promoted to HD families without evidence; predatory clinics offering stem-cell or gene "therapy" for HD; and any drug newly shown to be harmful. This lane protects families directly.` },
  { key: 'community', prompt: `COMMUNITY & ACCESS. Check HDBuzz, HDSA, HDYO, EHDN, CHDI and Enroll-HD for: new studies open to families, expanded access programs, changes to eligibility, conference results (CHDI/EHDN), and anything affecting how families take part in research.` },
]

phase('Sweep')
const swept = await parallel(
  LANES.map((l) => () =>
    agent(`${HONEST}\n\nUse WebSearch/WebFetch (and the ClinicalTrials.gov API where useful). ${l.prompt}\n\nReport only MATERIAL changes — new information that a well-informed HD family or the site would need to know. Mark materiality 'critical' if the site would now be wrong or a family could be misdirected.`,
      { label: `sweep:${l.key}`, phase: 'Sweep', schema: CHANGES, effort: 'medium' }),
  ),
)
const changes = swept.filter(Boolean).flatMap((s) => s.changes || [])

phase('Verify')
const V = {
  type: 'object',
  required: ['headline', 'verdict', 'note'],
  properties: {
    headline: { type: 'string' },
    verdict: { type: 'string', enum: ['confirmed', 'overstated', 'unverified', 'wrong'] },
    note: { type: 'string' },
    correctedStatement: { type: 'string' },
    sources: { type: 'array', items: { type: 'string' } },
  },
}
const verified = await parallel(
  changes.filter((c) => c.materiality !== 'minor').slice(0, 16).map((c) => () =>
    agent(`${HONEST}\n\nAdversarially verify this reported change before it reaches families. Try to disprove it. Confirm against a PRIMARY source; beware press-release spin and stale registry labels. If it is a trial result, check whether a biomarker change is being presented as clinical benefit.\n\nHEADLINE: ${c.headline}\nWHAT CHANGED: ${c.whatChanged}\nCLAIMED LEVEL: ${c.evidenceLevel}\nSOURCE: ${c.source}`,
      { label: `verify:${(c.headline || 'x').slice(0, 22)}`, phase: 'Verify', schema: V, effort: 'medium' }),
  ),
)

phase('Report')
const REPORT = {
  type: 'object',
  required: ['siteCorrections', 'draftFinding', 'summary'],
  properties: {
    siteCorrections: {
      type: 'array',
      items: {
        type: 'object',
        required: ['urgency', 'where', 'currentlySays', 'shouldSay'],
        properties: {
          urgency: { type: 'string', enum: ['immediate', 'soon', 'routine'] },
          where: { type: 'string' },
          currentlySays: { type: 'string' },
          shouldSay: { type: 'string' },
        },
      },
    },
    draftFinding: {
      type: 'object',
      description: 'a publish-ready finding in the site record structure',
      properties: {
        title: { type: 'string' },
        summary: { type: 'string' },
        tested: { type: 'array', items: { type: 'string' } },
        results: { type: 'array', items: { type: 'string' } },
        predictionTest: { type: 'string' },
        predictionExpect: { type: 'string' },
        sources: { type: 'array', items: { type: 'string' } },
      },
    },
    predictionsToScore: { type: 'array', items: { type: 'string' }, description: 'open predictions that new evidence may now resolve' },
    summary: { type: 'string' },
  },
}
const report = await agent(
  `${HONEST}\n\nYou are the editor. Turn verified changes into action. Produce: (1) SITE CORRECTIONS — anything now wrong or misleading, marked immediate if a family could be misdirected (e.g. a discontinued trial still shown as recruiting); (2) ONE publish-ready DRAFT FINDING in the site's record structure (what we tested / what we actually found / what we now predict — the prediction must be specific and falsifiable); (3) any OPEN PREDICTIONS the new evidence may now resolve. Drop anything unverified. Be conservative: it is better to publish nothing than to publish something that gives a family false hope.\n\nCHANGES:\n${JSON.stringify(changes).slice(0, 10000)}\n\nVERIFICATIONS:\n${JSON.stringify(verified.filter(Boolean)).slice(0, 9000)}`,
  { label: 'editor-report', phase: 'Report', schema: REPORT, effort: 'high' },
)

return { report, changeCount: changes.length, verifiedCount: verified.filter(Boolean).length }
