// Glossary terms added by the sd beginner lessons (part b). Same format as js/glossary.js.
export default {
  'cache-aside': { term: 'Cache-aside', def: 'A caching pattern where the app checks the cache first, reads the database on a miss and saves a copy. On a write it updates the database, then deletes the cached copy.' },
  eviction: { term: 'Eviction', def: 'Removing items from a full cache to make room for new ones.' },
  lru: { term: 'LRU (least recently used)', def: 'An eviction rule: when the cache is full, throw out the item that was used longest ago.' },
  'stale-data': { term: 'Stale data', def: 'A cached copy that is older than the real data, so it may be out of date.' },
  'hit-rate': { term: 'Hit rate', def: 'The share of requests a cache answers by itself. 90% means 9 out of 10 requests never reach the slower store behind it.' },
};
