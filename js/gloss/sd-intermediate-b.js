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
};
