// Glossary terms added by the do professional lessons (part b). Same format as js/glossary.js.
export default {
  chargeback: { term: 'Chargeback', def: 'Billing each team for the cloud costs it used, through the company’s own finance system. Showback only reports the cost.' },
  'unit-cost': { term: 'Unit cost', def: 'What one unit of business costs in cloud spending, such as one order or one user: the bill divided by the number of units.', eg: 'US$12,000 ÷ 80,000 orders = US$0.15 per order' },
  runbook: { term: 'Runbook', def: 'Written, step-by-step instructions for a known job, such as restoring a database or switching to a standby site.' },
  'pilot-light': { term: 'Pilot light', def: 'A disaster recovery setup where data is copied to a second site and core pieces wait there, but the app servers are off until needed.' },
  'warm-standby': { term: 'Warm standby', def: 'A smaller, fully working copy of production in a second site. It can take traffic at once and is scaled up in a disaster.' },
  'wheel-of-misfortune': { term: 'Wheel of Misfortune', def: 'A role-play drill described by Google SRE: a game master plays out an outage and on-call engineers talk through how they would fix it.' },
  'dora-metrics': { term: 'DORA metrics', def: 'Measures of software delivery from the DORA research programme: how fast changes reach production and how often they fail.', eg: 'Deployment frequency, change fail rate' },
  'error-budget': { term: 'Error budget', def: 'How much unreliability an SLO allows in a period. While some is left, releases go ahead; when it is spent, releases pause.' },
  cka: { term: 'CKA', def: 'Certified Kubernetes Administrator: a hands-on exam from the CNCF and the Linux Foundation, solved at a command line on real Kubernetes clusters.' },
};
