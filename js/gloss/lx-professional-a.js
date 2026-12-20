// Glossary terms added by the lx professional lessons (part a). Same format as js/glossary.js.
export default {
  'system-call': { term: 'System call', def: 'A request a program makes to the Linux kernel, such as opening, reading or writing a file. It is the only normal way for a program to use hardware.', eg: 'openat, read, write, close' },
  'user-space': { term: 'User space', def: 'Where ordinary programs run, from your shell to a web server. They cannot touch hardware directly and must ask the kernel with system calls.' },
  strace: { term: 'strace', def: 'A Linux tool that runs or attaches to a program and prints every system call it makes, with arguments and results. Traced programs run more slowly.', eg: 'strace -c ls' },
  namespace: { term: 'Namespace', def: 'A Linux kernel feature that gives a group of processes their own copy of something global, like process IDs, network or hostname. Containers are built from them.' },
  cgroup: { term: 'cgroup (control group)', def: 'A Linux kernel feature that groups processes and limits or measures what they use, such as CPU time and memory. In cgroups v2 each group is a folder under /sys/fs/cgroup.' },
  hardening: { term: 'Hardening', def: 'Making a system harder to attack by closing ways in: turning off what you don’t need, tightening logins, adding a firewall and keeping software updated.' },
  ufw: { term: 'ufw', def: 'Uncomplicated Firewall: a simple command-line tool, common on Ubuntu, for managing Linux firewall rules.', eg: 'sudo ufw allow 22/tcp' },
  nftables: { term: 'nftables', def: 'The modern Linux packet-filtering framework, part of netfilter in the kernel. It replaces iptables. Its command is nft.' },
  fail2ban: { term: 'fail2ban', def: 'A tool that reads log files and temporarily blocks IP addresses with too many failed logins, by adding firewall rules.' },
  'discretionary-access-control': { term: 'DAC (discretionary access control)', def: 'Access rules set by the owner of a file, like normal Linux permissions with chmod. The root user can bypass them.' },
  'mandatory-access-control': { term: 'MAC (mandatory access control)', def: 'Access rules set by a system-wide policy that users and programs cannot bypass. SELinux and AppArmor add MAC to Linux.' },
  selinux: { term: 'SELinux', def: 'Security-Enhanced Linux: a mandatory access control system that labels every process and file and allows only what its policy permits. Enforcing by default on Red Hat Enterprise Linux.' },
  apparmor: { term: 'AppArmor', def: 'A Linux security module that confines programs with per-program profiles, mostly listing the file paths each one may use. Loaded by default on Ubuntu.' },
  'use-method': { term: 'USE method', def: 'A performance checklist by Brendan Gregg: for every resource, check utilization, saturation and errors.' },
  'load-average': { term: 'Load average', def: 'Three numbers that show how many tasks were running or waiting to run, averaged over time. On Linux they also count tasks waiting for disk.', eg: 'load average: 0.42, 0.61, 0.70' },
};
