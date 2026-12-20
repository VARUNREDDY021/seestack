// Glossary terms added by the sd professional lessons (part a). Same format as js/glossary.js.
export default {
  redirect: { term: 'Redirect', def: 'A reply that says “what you want is at this other address”. The browser then goes there by itself.', eg: 'HTTP 302 with a Location header' },
  base62: { term: 'Base62', def: 'Writing numbers with 62 symbols: 0–9, a–z and A–Z. Big numbers become short strings.', eg: '1,000,000 is 4c92 in base62' },
  'snowflake-id': { term: 'Snowflake-style ID', def: 'A unique 64-bit number built from the time, a machine number and a counter, so many machines can make IDs without asking each other.' },
  'hash-function': { term: 'Hash function', def: 'A recipe that turns any input into a fixed-size number or string. The same input always gives the same result, but two inputs can sometimes collide.' },
  websocket: { term: 'WebSocket', def: 'A connection that starts as an HTTP request and then stays open, so the server and the browser or app can both send messages at any time.', eg: 'wss://chat.example.com' },
  'push-notification': { term: 'Push notification', def: 'An alert sent through the phone maker’s service that can wake an app or show a message even when the app isn’t open.' },
  heartbeat: { term: 'Heartbeat', def: 'A tiny “I’m still here” message sent regularly. When heartbeats stop, the other side assumes the sender is gone.' },
  'fan-out-on-write': { term: 'Fan-out on write (push)', def: 'Copying a new post into every follower’s feed list as soon as it is written, so reading the feed later is quick.' },
  'fan-out-on-read': { term: 'Fan-out on read (pull)', def: 'Building a feed only when someone opens it, by collecting the newest posts of everyone they follow.' },
};
