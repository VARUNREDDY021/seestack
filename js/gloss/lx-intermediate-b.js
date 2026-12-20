// Glossary terms added by the lx intermediate lessons (part b). Same format as js/glossary.js.
export default {
  'shell-script': { term: 'Shell script', def: 'A text file full of terminal commands that the shell runs from top to bottom, so you don’t have to type them each time.', eg: 'backup.sh copies your notes into a backup folder.' },
  shebang: { term: 'Shebang (#!)', def: 'The first line of a script, starting with #!. It names the program that should read the rest of the file.', eg: '#!/bin/bash' },
  'shell-variable': { term: 'Variable (shell)', def: 'A name that holds a value in the shell. Set it with name=value (no spaces) and read it with $name.', eg: 'city="Pune" then echo "$city"' },
  ssh: { term: 'SSH (Secure Shell)', def: 'A way to log in to another computer over a network and run commands on it. Everything sent is encrypted.', eg: 'ssh asha@203.0.113.10' },
  'private-key': { term: 'Private key', def: 'The secret half of a key pair. It stays on your own device and proves who you are. Never share it.', eg: '~/.ssh/id_ed25519' },
  'public-key': { term: 'Public key', def: 'The shareable half of a key pair. A server keeps it and uses it to check proofs made with your private key.', eg: '~/.ssh/id_ed25519.pub' },
  passphrase: { term: 'Passphrase', def: 'A password that locks your private key file, so a thief who copies the file still can’t use it.' },
  'host-fingerprint': { term: 'Host fingerprint', def: 'A short code made from a server’s own key. Checking it tells you that you reached the real server, not an impostor.', eg: 'SHA256:Jv3q…' },
  'known-hosts': { term: 'known_hosts', def: 'The file ~/.ssh/known_hosts, where ssh remembers the keys of servers you trusted. If a key later changes, ssh warns you.' },
  'network-interface': { term: 'Network interface', def: 'A connection point between a computer and a network, real (a network card or Wi-Fi) or virtual (the loopback). Each can have its own address.', eg: 'eth0, wlan0, lo' },
  icmp: { term: 'ICMP', def: 'Internet Control Message Protocol: small control messages between computers, such as “are you there?” and “here I am” used by ping, or “can’t reach that address”.' },
  archive: { term: 'Archive', def: 'One file that holds many files and folders inside it, so they are easy to copy, send or back up.', eg: 'photos.tar, site.zip' },
  compression: { term: 'Compression', def: 'Making data take less space by writing repeated patterns in a shorter way.', eg: 'gzip turns notes.txt into a smaller notes.txt.gz.' },
  lossless: { term: 'Lossless', def: 'Compression that gives back every byte exactly when you unpack it. Nothing is thrown away.' },
};
