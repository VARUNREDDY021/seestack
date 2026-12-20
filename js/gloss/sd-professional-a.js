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
  transcoding: { term: 'Transcoding', def: 'Turning a video file into other formats, sizes or bitrates, so it can play well on different screens and networks.' },
  rendition: { term: 'Rendition', def: 'One prepared version of a video at a set size and bitrate, such as 720p at 3,000 kbit/s.' },
  keyframe: { term: 'Keyframe', def: 'A complete picture in a video. Frames between keyframes only store what changed, so playback can start or switch at a keyframe.' },
  hls: { term: 'HLS (HTTP Live Streaming)', def: 'A way to stream video over plain HTTP: a .m3u8 playlist lists the versions and their short segments, and the player picks one.' },
  'mpeg-dash': { term: 'MPEG-DASH', def: 'An international standard for adaptive streaming over HTTP. An XML file called an MPD describes the versions and segments.' },
  geohash: { term: 'Geohash', def: 'A short text code for a place on Earth, made from its latitude and longitude. Longer codes mean smaller areas, and codes that start the same are usually close.', eg: 'tepf8x' },
  quadtree: { term: 'Quadtree', def: 'A way to index a map: a square is split into four smaller squares, and busy squares keep splitting, so crowded areas get small cells.' },
};
