// Glossary terms added by the net professional lessons (part b). Same format as js/glossary.js.
export default {
  // Congestion control
  'packet-queue': { term: 'Router queue', def: 'A small waiting room inside a router where packets wait their turn to go out. When it is full, new packets are dropped.' },
  'congestion-control': { term: 'Congestion control', def: 'The rules a sender follows to decide how fast to send, so a shared network does not jam.' },
  'congestion-window': { term: 'Congestion window (cwnd)', def: 'The most data a TCP sender lets travel without an answer yet. It grows while things go well and shrinks after a loss.' },
  'slow-start': { term: 'Slow start', def: 'How a TCP connection begins: the window grows by about one packet per ACK, so it roughly doubles each round trip.' },
  aimd: { term: 'AIMD', def: 'Additive increase, multiplicative decrease: grow the window a little each round trip, and cut it by a fraction (classically half) after a loss.' },
  cubic: { term: 'CUBIC', def: 'A TCP congestion control recipe (RFC 9438) whose window grows along a curve based on the time since the last loss.' },
  bbr: { term: 'BBR', def: 'A congestion control recipe from Google that measures a path’s bandwidth and round-trip time and paces packets to match.' },
  bufferbloat: { term: 'Bufferbloat', def: 'Extra delay caused when router queues are very large and stay full, so every packet waits in a long line.' },
  // Packet capture
  'packet-capture': { term: 'Packet capture', def: 'Copying the packets that pass a network card, with the time of each, so they can be studied.' },
  pcap: { term: 'pcap file', def: 'The common file format for saved packet captures. tcpdump writes it and Wireshark can open it.' },
  tcpdump: { term: 'tcpdump', def: 'A free command-line tool that captures packets and prints or saves them.', eg: 'sudo tcpdump -i eth0 -n port 53' },
  wireshark: { term: 'Wireshark', def: 'A free, open-source program for capturing packets and looking inside them, layer by layer.' },
  'display-filter': { term: 'Display filter', def: 'A Wireshark rule that shows only matching packets from a capture. The others stay in the file.', eg: 'dns' },
  'capture-filter': { term: 'Capture filter', def: 'A rule that decides which packets get saved at all while capturing. Packets that don’t match are never kept.', eg: 'port 53' },
  // Office design
  ssid: { term: 'SSID', def: 'The name of a Wi-Fi network, as shown in your phone’s list. One access point can broadcast several.' },
  '802-1x': { term: '802.1X', def: 'An IEEE standard that makes each person or device sign in with their own account before the network lets them on.' },
  'captive-portal': { term: 'Captive portal', def: 'The web page you must accept or sign in on before a guest Wi-Fi lets you onto the internet.' },
  'deny-by-default': { term: 'Deny by default', def: 'A firewall policy: block all traffic unless a rule clearly allows it.' },
  // Careers
  certification: { term: 'Certification', def: 'A title you earn by passing an exam set by a company or industry group. It shows you covered a set list of topics.' },
  'vendor-neutral': { term: 'Vendor-neutral', def: 'Not tied to one company’s products. The ideas apply whatever brand of equipment you use.' },
  'network-plus': { term: 'CompTIA Network+', def: 'A vendor-neutral networking certification from CompTIA. It covers networking ideas whatever brand of equipment you use.' },
  ccna: { term: 'CCNA', def: 'Cisco Certified Network Associate: Cisco’s associate-level networking certification, exam 200-301.' },
};
