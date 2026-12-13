export const qbrMonthlySavings = { value: '500+', label: 'Hours saved monthly' } as const;

export const caseStudies = [
  {
    slug: 'g2-churn-risk',
    title: 'Churn-Risk Alert Agent',
    shortName: 'G2',
    context: 'G2 · Customer Success',
    summary: 'G2 asked me to send health scores to Slack. After 13 interviews with customer success managers, I proposed and built an agent that uses product data, Salesforce records, emails, Gong calls and Slack threads to explain renewal risk and recommend what to do next.',
    stats: [
      { value: '1,470+', label: 'Alerts delivered' },
      { value: '630+', label: 'Accounts covered' },
      { value: '$13M+', label: 'ARR on flagged accounts' },
      { value: '2+ hrs', label: 'Saved per account' },
    ],
  },
  {
    slug: 'axiom-engine',
    title: 'Axiom Engine',
    shortName: 'Axiom',
    context: 'Independent project · AI infrastructure',
    summary: 'I built an AI tutor that turns algorithm questions into interactive diagrams. Its compiler repairs broken model output before students see it.',
    stats: [
      { value: '~95%', label: 'Broken diagrams repaired' },
      { value: '31', label: 'API endpoints' },
      { value: '219', label: 'Tests' },
      { value: '4', label: 'Repair tiers' },
    ],
  },
  {
    slug: 'g2-qbr-agent',
    title: 'QBR Agent',
    shortName: 'QBR',
    context: 'G2 · Customer Success',
    summary: 'A Claude skill that turns 3–5 hours of business-review prep into one command. It reads nine GTM systems, cites a source for every figure, and builds an editable deck that cannot leave with internal notes in it.',
    stats: [
      { value: '5×', label: 'Review capacity, 56 → 284 a month' },
      qbrMonthlySavings,
      { value: '9', label: 'GTM systems per review' },
      { value: '7', label: 'Eval-gated releases in 3 weeks' },
    ],
  },
] as const;

export type CaseStudy = (typeof caseStudies)[number];
