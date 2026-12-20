// Glossary terms added by the do intermediate lessons (part b). Same format as js/glossary.js.
export default {
  secret: { term: 'Secret', def: 'A value that lets someone in, such as a password, API key, token or SSH key. Keep it out of code and logs.', eg: 'A deploy token stored in the CI secret store.' },
  redaction: { term: 'Redaction (masking)', def: 'Hiding a sensitive value in output, such as a build log, by replacing it. It only catches values the tool knows about.' },
  'secret-rotation': { term: 'Secret rotation', def: 'Replacing a secret with a new one and turning the old one off, regularly or right after a leak.' },
  oidc: { term: 'OpenID Connect (OIDC)', def: 'A standard for proving identity with signed tokens. A CI job can trade its ID token for a short-lived cloud key, so no long-lived key is stored.' },
  alert: { term: 'Alert', def: 'A message telling a person that something needs attention: a page (urgent), a ticket (can wait) or an email.' },
  dashboard: { term: 'Dashboard', def: 'A ready-made page of graphs showing a service’s most important metrics at a glance.' },
  'counter-metric': { term: 'Counter (metric)', def: 'A metric that only goes up, or resets to zero when the program restarts.', eg: 'Total requests served.' },
  'gauge-metric': { term: 'Gauge (metric)', def: 'A metric that can go up and down.', eg: 'Memory in use right now.' },
  'alert-fatigue': { term: 'Alert fatigue', def: 'When people get so many alerts that they start ignoring them, including the real ones.' },
  'log-aggregation': { term: 'Log aggregation', def: 'Collecting the logs from many servers and apps into one place where they can be searched together.' },
  pii: { term: 'Personal data (PII)', def: 'Personally identifiable information: anything that can identify a person, such as a name, email address or phone number.' },
  'log-injection': { term: 'Log injection', def: 'An attack where someone puts new-line characters into input so the log shows fake entries.' },
  'kill-switch': { term: 'Kill switch', def: 'A long-lived flag that lets operators turn off a feature fast, for example to save the important parts under heavy load.' },
  'flag-debt': { term: 'Flag debt', def: 'The cost of old feature flags left in the code: extra paths to test and understand. Remove flags once they’ve done their job.' },
  'ab-test': { term: 'A/B test', def: 'Showing two versions (A and B) to different groups of users and measuring which works better.' },
};
