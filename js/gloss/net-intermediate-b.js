// Glossary terms added by the net intermediate lessons (part b). Same format as js/glossary.js.
export default {
  dhcp: { term: 'DHCP', def: 'Dynamic Host Configuration Protocol. A service that automatically gives each device that joins a network an IP address and the other settings it needs.', eg: 'Your Wi-Fi router gives your phone 192.168.1.23 using DHCP.' },
  'dhcp-lease': { term: 'Lease (DHCP)', def: 'The length of time a device may keep an address from DHCP. The device renews it before it runs out, or gives the address back.', eg: 'A 24-hour lease is renewed after 12 hours.' },
  'dhcp-relay': { term: 'DHCP relay', def: 'A helper, usually on a router, that forwards DHCP messages between devices on one network and a DHCP server on another.' },
  hexadecimal: { term: 'Hexadecimal (hex)', def: 'Counting with 16 digits: 0 to 9, then a to f for ten to fifteen. One hex digit stands for 4 bits.', eg: 'ff in hex is 255.' },
  slaac: { term: 'SLAAC', def: 'Stateless Address Autoconfiguration. An IPv6 device builds its own address from the prefix its router announces, with no DHCP server needed.' },
  'link-local': { term: 'Link-local address', def: 'An address that only works on the local network, never through a router. In IPv6 they start with fe80.' },
  'dual-stack': { term: 'Dual stack', def: 'Running IPv4 and IPv6 at the same time on one device or network, so it can talk to both kinds of systems.' },
  certificate: { term: 'Certificate (TLS)', def: 'A signed digital document that says which public key belongs to which website name, who issued it and until when it is valid.', eg: 'Your browser checks shop.example’s certificate before showing the page.' },
  'certificate-authority': { term: 'Certificate authority (CA)', def: 'An organisation that checks you control a website name and then signs your certificate. Browsers and devices ship with a list of root CAs they trust.', eg: 'Let’s Encrypt is a free CA.' },
  phishing: { term: 'Phishing', def: 'A trick where a fake website or message pretends to be a real one, so you hand over passwords or card details.' },
};
