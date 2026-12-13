// Handwritten examples for the portfolio. All records share a simulated Oct 20 alert.
export const readingDates = ['Aug 1', 'Sep 1', 'Oct 1', 'Oct 20', 'Nov 1', 'Nov 3', 'Nov 19', 'Dec 1', 'Dec 7'];
export const firstAlert = 3;

export type DemoAccount = {
  name: string;
  segment: string;
  owner: string;
  manager: string;
  am: string;
  renewal: string;
  arr: number;
  product: string;
  verdict: 'Need help' | 'No response' | 'In motion' | 'Wrong read' | 'Set to renew';
  outcome?: 'Renewed' | 'Churned';
  pulse: [number, number, number, number, number, number, number, number, number];
  signal: string;
  actions: { task: string; evidence?: string }[];
  reply?: string;
};

export const demoAccounts: DemoAccount[] = [
  {
    name: 'Northpine', segment: 'Mid-market', owner: 'Leah Park', manager: 'Mira Ellis', am: 'Evan Ross',
    renewal: 'Jan 26', arr: 36000, product: 'Product profile', verdict: 'Need help',
    pulse: [6.5, 5.5, 4, 3, 3.5, 4, 5.5, 6, 6.5],
    signal: 'Salesforce shows a Jan 26 renewal. Looker shows no new reviews in 90 days. On the Oct 16 Gong call, marketing said the sponsor had left and the new buyer wanted recent customer feedback. That afternoon, marketing approved 24 recipients by email.',
    actions: [
      { task: 'Launch the review campaign with the 24 customers marketing approved on Oct 16.', evidence: 'Campaign sent Oct 23. Six new reviews appeared on the profile.' },
      { task: 'Send the new reviews to the marketing lead and ask who will own the January renewal.', evidence: 'Follow-up sent Nov 12. Marketing confirmed that the new VP owns the budget.' },
    ],
    reply: 'The campaign brought in six reviews. I sent them to our marketing lead and confirmed the new VP owns the budget. Can you join the renewal call to help me get a decision from the VP?',
  },
  {
    name: 'Slate Harbor', segment: 'Enterprise', owner: 'Rae Cole', manager: 'Jules Hart', am: 'Iris Lowe',
    renewal: 'Feb 12', arr: 82000, product: 'Buyer Intent', verdict: 'Need help',
    pulse: [6, 5.5, 4.5, 4, 3.5, 3.5, 3, 3, 3.5],
    signal: 'The CRM sync stopped after a permissions change. On the last Gong call, the sales lead said reps had stopped receiving buyer signals.',
    actions: [
      { task: 'Ask the CRM admin to reconnect the integration and send one test account through.', evidence: 'The admin reconnected the integration. The test account arrived in the CRM.' },
      { task: 'Bring Sales Ops to the next review to verify that a routed account reaches the right rep.' },
    ],
    reply: 'The sync is back. We still need the sales operations lead to approve the routing rule. Can you get us an introduction?',
  },
  {
    name: 'Elm & Finch', segment: 'Small business', owner: 'Jon Ames', manager: 'Theo Diaz', am: 'Nell West',
    renewal: 'Mar 10', arr: 12000, product: 'Product profile', verdict: 'No response',
    pulse: [5, 5.5, 4.5, 3.5, 3, 3, 2.5, 2, 2],
    signal: 'The only active admin left the company. The replacement has yet to sign in, and the onboarding invite expired.',
    actions: [
      { task: 'Confirm the new admin with the buyer, then reissue the expired invitation.' },
      { task: 'Use the first login to walk through the outstanding profile updates together.' },
    ],
  },
  {
    name: 'Copper Orchard', segment: 'Mid-market', owner: 'Milo Gray', manager: 'Jules Hart', am: 'Nell West',
    renewal: 'Jan 18', arr: 28000, product: 'Buyer Intent', verdict: 'No response',
    pulse: [6, 5, 4, 4, 4, 3.5, 3.5, 3, 3],
    signal: 'Looker shows that the weekly export stopped in September. The customer had planned to move the report to a shared inbox.',
    actions: [
      { task: 'Confirm the new inbox with RevOps and send the latest intent report there.' },
      { task: 'Ask the sales lead to pick three accounts from the report for the next pipeline review.' },
    ],
  },
  {
    name: 'Riverstone Labs', segment: 'Mid-market', owner: 'Noa Chen', manager: 'Theo Diaz', am: 'Evan Ross',
    renewal: 'Feb 24', arr: 42000, product: 'Product profile', verdict: 'In motion',
    pulse: [5, 5, 4.5, 4, 4, 4.5, 4.5, 5, 5.5],
    signal: 'The team paused invites during a rebrand. The last Gong call confirmed that an old link was still in the invite template.',
    actions: [
      { task: 'Replace the old listing link and verify the destination with a test invite.', evidence: 'The admin verified the new link on a test invite.' },
      { task: 'Restart the campaign with the opted-in customer list after brand approval.' },
    ],
    reply: 'The admin verified the new listing. Brand review is scheduled for Friday, then we can send.',
  },
  {
    name: 'Cedarloom', segment: 'Enterprise', owner: 'Leah Park', manager: 'Mira Ellis', am: 'Iris Lowe',
    renewal: 'Mar 22', arr: 96000, product: 'Buyer Intent', verdict: 'Set to renew',
    pulse: [6.5, 5, 4, 4, 5, 5, 6, 6.5, 7],
    signal: 'The champion wanted to see which active deals had intent activity before committing to another year.',
    actions: [
      { task: 'Match last month’s intent report to the open opportunities the champion shared.', evidence: 'The joint review covered eight matching opportunities.' },
      { task: 'Confirm budget approval with the buyer before the procurement meeting.', evidence: 'The budget owner confirmed renewal in writing.' },
    ],
    reply: 'The buyer approved the renewal. Procurement is handling the paperwork.',
  },
  {
    name: 'Junefoil', segment: 'Small business', owner: 'Nia Bell', manager: 'Mira Ellis', am: 'Nell West',
    renewal: 'Feb 8', arr: 16000, product: 'Product profile', verdict: 'Wrong read',
    pulse: [5.5, 5, 4, 3.5, 3.5, 3.5, 4, 4, 4],
    signal: 'Review volume fell sharply after two product listings merged.',
    actions: [
      { task: 'Check whether the review report is still pointing at the retired listing.', evidence: 'The owner confirmed the report had the retired listing ID.' },
    ],
    reply: 'Reviews are arriving on the combined profile. I flagged the old mapping for correction.',
  },
  {
    name: 'Bright Acre', segment: 'Enterprise', owner: 'Rae Cole', manager: 'Jules Hart', am: 'Evan Ross',
    renewal: 'Mar 4', arr: 74000, product: 'Buyer Intent', verdict: 'Set to renew', outcome: 'Renewed',
    pulse: [5.5, 5, 4, 4, 4, 4.5, 5.5, 6.5, 7],
    signal: 'The customer needed pipeline attribution to justify an early renewal.',
    actions: [
      { task: 'Bring the matched pipeline report to the finance review.', evidence: 'Finance accepted the report and approved the early renewal.' },
    ],
    reply: 'The buyer signed early after our finance review.',
  },
  {
    name: 'Quill Basin', segment: 'Mid-market', owner: 'Jon Ames', manager: 'Theo Diaz', am: 'Iris Lowe',
    renewal: 'Jan 9', arr: 24000, product: 'Product profile', verdict: 'In motion', outcome: 'Churned',
    pulse: [6, 4.5, 3.5, 3, 3, 2.5, 2, 2, 1.5],
    signal: 'A budget freeze put the renewal on hold. The buyer requested a smaller package.',
    actions: [
      { task: 'Review a reduced scope with the buyer before the budget deadline.', evidence: 'The buyer reviewed the smaller package and declined it.' },
    ],
    reply: 'Finance declined both options. I recorded the decision on the renewal.',
  },
];
