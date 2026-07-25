export const meta = {
  name: 'hd-verify-claim',
  description: 'Adversarially verify any HD claim before publishing it: multi-lens refutation, evidence grading, and a safety check. Pass the claim via args.',
  whenToUse: 'Before publishing ANY scientific claim, or when someone sends you a claim about HD you want checked. Pass the claim text as args.',
  phases: [
    { title: 'Refute', detail: 'independent lenses each try to break the claim' },
    { title: 'Judge', detail: 'weigh the attacks and issue a publishable verdict' },
  ],
}

const CLAIM = typeof args === 'string' ? args : args?.claim || 'No claim supplied — report this as an error.'

const HONEST = `You serve a Huntington's disease nonprofit that REJECTS false hope. There is no cure for HD and no approved disease-slowing therapy. Your job is to try to BREAK the claim, not to support it. Cite primary sources. Registry labels can be stale. Never produce anything that could read as medical advice.`

const ATTACK = {
  type: 'object',
  required: ['lens', 'strongestObjection', 'survives'],
  properties: {
    lens: { type: 'string' },
    strongestObjection: { type: 'string' },
    survives: { type: 'boolean', description: 'does the claim survive THIS lens' },
    correctedVersion: { type: 'string', description: 'what would be defensible instead' },
    sources: { type: 'array', items: { type: 'string' } },
  },
}

const LENSES = [
  'FACTUAL ACCURACY — is the underlying fact right, current, and correctly attributed to its source? Check dates and whether newer evidence supersedes it.',
  'EVIDENCE GRADE — is a cell/mouse result being presented as human? A biomarker as a clinical benefit? An external-control comparison as a randomized one? An interim as final?',
  'MAGNITUDE — is the effect size real and correctly stated, with its uncertainty? Is a small real effect being inflated?',
  'SAFETY — could a family act on this in a way that harms them (taking something, stopping something, chasing a dead trial, paying a predatory clinic)?',
  'FALSE HOPE — does the phrasing imply a cure, a promise, or a certainty the evidence does not support? Would a frightened parent misread it?',
]

phase('Refute')
const attacks = await parallel(
  LENSES.map((lens) => () =>
    agent(`${HONEST}\n\nYou are the ${lens}\n\nUse WebSearch/WebFetch. Attack this claim from your lens ONLY. State the strongest objection you can substantiate, whether the claim survives your lens, and what a defensible version would say instead.\n\nCLAIM UNDER REVIEW:\n"""${CLAIM}"""`,
      { label: `refute:${lens.split(' ')[0].toLowerCase()}`, phase: 'Refute', schema: ATTACK, effort: 'medium' }),
  ),
)

phase('Judge')
const VERDICT = {
  type: 'object',
  required: ['verdict', 'publishable', 'reasoning'],
  properties: {
    verdict: { type: 'string', enum: ['accurate', 'needs-context', 'overstated', 'false', 'unsafe'] },
    publishable: { type: 'boolean' },
    publishableVersion: { type: 'string', description: 'exact wording safe to publish, or empty if it should not be published' },
    reasoning: { type: 'string' },
    requiredCaveats: { type: 'array', items: { type: 'string' } },
    sources: { type: 'array', items: { type: 'string' } },
  },
}
const judged = await agent(
  `${HONEST}\n\nYou are the neutral judge. Given every lens's attack, rule on the claim. If ANY lens found a safety problem, the claim is not publishable as written. Produce the exact wording that would be safe and accurate to publish (or state it should not be published), plus the caveats that must travel with it.\n\nCLAIM:\n"""${CLAIM}"""\n\nATTACKS:\n${JSON.stringify(attacks.filter(Boolean)).slice(0, 12000)}`,
  { label: 'judge', phase: 'Judge', schema: VERDICT, effort: 'high' },
)

return { claim: CLAIM, attacks: attacks.filter(Boolean), verdict: judged }
