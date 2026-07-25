export const meta = {
  name: 'hd-score-predictions',
  description: 'Check every open published prediction against current evidence and score it confirmed / refuted / still-open. Keeps the foundation publicly accountable.',
  whenToUse: 'Run monthly, or whenever a major trial reads out. Feeds research-engine/ledger/predictions.json.',
  phases: [
    { title: 'Check', detail: 'search for evidence that resolves each open prediction' },
    { title: 'Adjudicate', detail: 'score honestly, including against ourselves' },
  ],
}

const HONEST = `You serve a Huntington's disease nonprofit that publicly scores its own predictions. Being proven WRONG and saying so is the point — do not protect the foundation's ego. Cite primary sources. There is no cure for HD.`

// Predictions are passed in via args (from research-engine/ledger/predictions.json).
const PREDICTIONS = Array.isArray(args) ? args : args?.predictions || []

const CHECK = {
  type: 'object',
  required: ['id', 'evidenceFound', 'resolves'],
  properties: {
    id: { type: 'string' },
    evidenceFound: { type: 'string' },
    resolves: { type: 'boolean', description: 'does current evidence settle this prediction' },
    direction: { type: 'string', enum: ['supports', 'contradicts', 'mixed', 'none'] },
    sources: { type: 'array', items: { type: 'string' } },
  },
}

phase('Check')
const checks = await parallel(
  PREDICTIONS.slice(0, 20).map((p) => () =>
    agent(`${HONEST}\n\nUse WebSearch/WebFetch. Search for any evidence published SINCE this prediction was made that would confirm or refute it. Be rigorous: partial or indirect evidence does NOT resolve a prediction. Look hardest for evidence that would prove us WRONG.\n\nPREDICTION ID: ${p.id}\nMADE: ${p.date}\nTHE TEST: ${p.test}\nWE EXPECTED: ${p.expect}`,
      { label: `check:${(p.id || 'x').slice(0, 22)}`, phase: 'Check', schema: CHECK, effort: 'medium' }),
  ),
)

phase('Adjudicate')
const SCORE = {
  type: 'object',
  required: ['scored', 'calibrationNote'],
  properties: {
    scored: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'status', 'rationale'],
        properties: {
          id: { type: 'string' },
          status: { type: 'string', enum: ['open', 'confirmed', 'refuted', 'partly-confirmed'] },
          rationale: { type: 'string' },
          publicNote: { type: 'string', description: 'plain-language line to publish on the site' },
          sources: { type: 'array', items: { type: 'string' } },
        },
      },
    },
    calibrationNote: { type: 'string', description: 'honest assessment of our overall track record so far' },
  },
}
const scored = await agent(
  `${HONEST}\n\nAdjudicate each prediction. Default to 'open' — only mark confirmed or refuted when the evidence genuinely settles it. If we were wrong, say so plainly and write the public note in a way that owns the error without excuses. Then give an honest calibration assessment of our track record, including any pattern in HOW we are wrong (e.g. systematically over-optimistic about magnitude).\n\nPREDICTIONS:\n${JSON.stringify(PREDICTIONS).slice(0, 8000)}\n\nEVIDENCE CHECKS:\n${JSON.stringify(checks.filter(Boolean)).slice(0, 10000)}`,
  { label: 'adjudicate', phase: 'Adjudicate', schema: SCORE, effort: 'high' },
)

return { scored, checked: checks.filter(Boolean).length }
