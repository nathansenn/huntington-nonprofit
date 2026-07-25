export const meta = {
  name: 'hd-red-team',
  description: 'Red-team any draft before it is published to families: fact-check, false-hope audit, family-sensitivity, self-audit fidelity, and clarity. Pass the draft text via args.',
  whenToUse: 'Before publishing any page, post, essay, or grant text. Pass the draft as args.',
  phases: [{ title: 'Review', detail: 'five independent reviewers return line-level issues' }],
}

const DRAFT = typeof args === 'string' ? args : args?.draft || 'No draft supplied — report this as an error.';

const HONEST = `You review for a Huntington Family Hope Foundation, which was rebuilt specifically to REMOVE fabricated "proven cure" claims. There is no cure for HD. Be rigorous and specific: quote the exact phrase you are flagging and give a concrete replacement.`

const ISSUES = {
  type: 'object',
  required: ['lens', 'verdict', 'issues'],
  properties: {
    lens: { type: 'string' },
    verdict: { type: 'string', enum: ['ship', 'ship-with-edits', 'revise', 'hold'] },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        required: ['severity', 'quote', 'problem', 'fix'],
        properties: {
          severity: { type: 'string', enum: ['critical', 'major', 'minor'] },
          quote: { type: 'string' },
          problem: { type: 'string' },
          fix: { type: 'string' },
        },
      },
    },
    praise: { type: 'string', description: 'what works and must be preserved verbatim' },
  },
}

const LENSES = [
  { key: 'factcheck', prompt: 'FACT-CHECK. Verify every scientific and factual claim against current primary sources (use WebSearch on the load-bearing ones). Flag anything wrong, outdated, or subtly overstated. Numbers, dates and trial statuses must be defensible — and remember registry labels can be stale.' },
  { key: 'falsehope', prompt: 'FALSE HOPE / RESPONSIBLE COMMUNICATION. Flag any phrase implying certainty, a cure, or a promise the evidence cannot support; check caveats sit in the same breath as hopeful numbers; check a biomarker change is never presented as patient benefit. Also flag the opposite failure: so hedged it becomes bleak or useless.' },
  { key: 'family', prompt: 'FAMILY SENSITIVITY. Real people are named here, including a deceased mother and a living at-risk child. Flag anything exploitative, clinically cold, pitying, or that over-shares a child\'s medical risk. Would this read as dignified to the family it is about?' },
  { key: 'fidelity', prompt: 'SELF-AUDIT FIDELITY. Where the draft describes our own methods, errors, or AI use, check it is represented accurately — neither hidden nor dramatised. AI involvement must be disclosed plainly, and any correction we claim to have made must be stated truthfully.' },
  { key: 'clarity', prompt: 'CLARITY. Assess flow and jargon for a lay HD family. Flag drug-code alphabet soup, unexplained trial terms, and muddy arguments. Suggest the single highest-value structural improvement.' },
]

phase('Review')
const reviews = await parallel(
  LENSES.map((l) => () =>
    agent(`${HONEST}\n\nYou are the ${l.key.toUpperCase()} reviewer. ${l.prompt}\n\nReturn line-level issues (quote the exact phrase), a verdict, and what to preserve.\n\nDRAFT:\n"""${DRAFT}"""`,
      { label: `review:${l.key}`, phase: 'Review', schema: ISSUES, effort: 'medium' }),
  ),
)

const clean = reviews.filter(Boolean)
const blocking = clean.filter((r) => r.verdict === 'hold' || r.verdict === 'revise')
const critical = clean.flatMap((r) => (r.issues || []).filter((i) => i.severity === 'critical'))

return {
  reviews: clean,
  publishable: blocking.length === 0 && critical.length === 0,
  criticalIssues: critical,
  summary: `${clean.length} reviewers · ${critical.length} critical issue(s) · ${blocking.length} blocking verdict(s)`,
}
