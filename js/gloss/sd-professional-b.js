// Glossary terms added by the sd professional lessons (part b). Same format as js/glossary.js.
export default {
  psp: { term: 'Payment service provider (PSP)', def: 'A company that accepts card and other payments for a business and passes the money on to it.', eg: 'Stripe and Adyen are PSPs.' },
  'pci-dss': { term: 'PCI DSS', def: 'The card industry’s security standard for anyone who stores, processes or transmits card data.' },
  'idempotency-key': { term: 'Idempotency key', def: 'A unique ID the client sends with a request. If the same key arrives again, the server returns the first result instead of doing the work twice.' },
  'double-entry': { term: 'Double-entry bookkeeping', def: 'Writing every money movement twice: one account goes down and another goes up by the same amount, so all entries add up to zero.' },
  ledger: { term: 'Ledger', def: 'The book of record for money: a list of entries that is only ever added to, never edited.' },
  webhook: { term: 'Webhook', def: 'A URL on your server that another service calls to tell you something happened.', eg: 'POST /webhooks/payments' },
  reconciliation: { term: 'Reconciliation', def: 'Comparing your own records with an outside report, line by line, to find anything missing or different.' },
  'web-crawler': { term: 'Web crawler', def: 'A program that downloads web pages, finds the links in them and follows those links to more pages.', eg: 'Search engines use crawlers to build their index.' },
  'url-frontier': { term: 'URL frontier', def: 'A crawler’s to-do list: the URLs it has found but not downloaded yet, in the order it will fetch them.' },
  'robots-txt': { term: 'robots.txt', def: 'A file at the top of a website that tells crawlers which paths they may and may not fetch. It is a request, not a lock.', eg: 'Disallow: /cart' },
  'canonical-url': { term: 'Canonical URL', def: 'The one preferred address for a page that can be reached through several URLs.' },
  'content-fingerprint': { term: 'Content fingerprint', def: 'A short number worked out from a page’s content. Two pages with the same fingerprint are almost certainly the same.' },
  'crawler-trap': { term: 'Crawler trap', def: 'A set of URLs that never ends, such as a calendar with an endless “next month” link, which can keep a crawler busy forever.' },
  'conditional-request': { term: 'Conditional request', def: 'An HTTP request that says “only send the page if it changed”. If it did not, the server replies 304 Not Modified with no body.', eg: 'If-None-Match: "v7"' },
};
