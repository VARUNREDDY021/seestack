// Glossary terms added by the net advanced lessons (part b). Same format as js/glossary.js.
export default {
  'round-robin': { term: 'Round robin', def: 'A way to share work by taking turns: first server, second, third, then back to the first.' },
  'least-connections': { term: 'Least connections', def: 'A load-balancing rule that sends each new request to the server with the fewest open connections.' },
  'sticky-session': { term: 'Sticky session', def: 'Sending the same visitor to the same server every time, often by using a cookie.' },
  'tls-termination': { term: 'TLS termination', def: 'Decrypting HTTPS at a load balancer or proxy, so it can read the request before passing it on.' },
  'head-of-line-blocking': { term: 'Head-of-line blocking', def: 'When one slow or lost item at the front of a queue makes everything behind it wait.' },
  multiplexing: { term: 'Multiplexing', def: 'Sending several streams of data over one connection at the same time, mixed in small pieces.' },
  bandwidth: { term: 'Bandwidth', def: 'The most data a link or path can carry each second, usually in megabits per second (Mb/s).' },
  throughput: { term: 'Throughput', def: 'How much data actually gets through each second. It is never more than the bandwidth, and often less.' },
  rtt: { term: 'Round-trip time (RTT)', def: 'How long it takes for a message to reach the other side and for the reply to come back.', eg: 'ping shows it as time=12.4 ms' },
};
