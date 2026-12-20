// Glossary terms added by the sd intermediate lessons (part b). Same format as js/glossary.js.
export default {
  'pub-sub': { term: 'Publish and subscribe (pub/sub)', def: 'A way of sending messages where a sender posts to a topic and every receiver that subscribed to it gets its own copy.' },
  publisher: { term: 'Publisher', def: 'The program that sends a message to a topic. It doesn’t need to know who will receive it.' },
  subscriber: { term: 'Subscriber', def: 'A program that has asked to receive every message sent to a topic.' },
  'event-log': { term: 'Event log', def: 'A list of events that only grows at the end and keeps old events for a set time, so readers can read them again.', eg: 'Apache Kafka' },
  retention: { term: 'Retention', def: 'How long stored messages or data are kept before they are removed.', eg: 'keep events for 7 days' },
  offset: { term: 'Offset', def: 'In an event log, the position number of an event. Each reader remembers the offset it has reached.' },
  'topic-partition': { term: 'Partition (of a topic)', def: 'One slice of a topic. A big topic is split into several, kept on different servers, so more machines can work at once.' },
  'consumer-group': { term: 'Consumer group', def: 'A team of readers that share a topic’s work: each partition is read by one member of the group at a time.' },
  'rate-limiting': { term: 'Rate limiting', def: 'Capping how many requests one user or key may send in a given time. Extra requests are refused or made to wait.' },
  'token-bucket': { term: 'Token bucket', def: 'A rate limit where tokens refill at a steady rate up to a maximum, and each request spends one. Short bursts are allowed.' },
  'leaky-bucket': { term: 'Leaky bucket', def: 'A rate limit where requests leave at a fixed, steady rate. Extra requests wait, and are refused when the bucket is full.' },
  'fixed-window': { term: 'Fixed window', def: 'A rate limit that counts requests in set blocks of time, such as each clock minute, and resets to zero at the start of each.' },
  'sliding-window': { term: 'Sliding window', def: 'A rate limit that always counts requests over the most recent stretch of time, such as the last 60 seconds.' },
  'retry-after': { term: 'Retry-After', def: 'An HTTP header that tells the client how long to wait before trying again, in seconds or as a date.', eg: 'Retry-After: 120' },
};
