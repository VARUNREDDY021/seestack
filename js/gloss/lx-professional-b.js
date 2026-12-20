// Glossary terms added by the lx professional lessons (part b). Same format as js/glossary.js.
export default {
  'on-call': { term: 'On call', def: 'Being the person who gets alerted, day or night, when a system breaks, and who starts fixing it.' },
  'deleted-open-file': { term: 'Deleted but open file', def: 'A file whose name was removed with rm while a program still has it open. Its data keeps using disk space until that program closes it.', eg: 'sudo lsof +L1 lists them.' },
  'log-rotation': { term: 'Log rotation', def: 'Regularly renaming a log, starting a fresh one, compressing old copies and deleting the oldest, so logs never fill the disk.', eg: 'logrotate does this on most Linux servers.' },
  ansible: { term: 'Ansible', def: 'A free, open-source tool that sets up and updates many servers from one machine, using files that describe how each server should look.' },
  'control-node': { term: 'Control node', def: 'The machine where Ansible is installed and where you run it. It reaches out to the servers it manages.' },
  'managed-node': { term: 'Managed node', def: 'A server that Ansible manages. It needs no Ansible software, only an SSH login and Python.' },
  'ansible-inventory': { term: 'Inventory (Ansible)', def: 'A file that lists the servers Ansible manages and sorts them into groups, such as web or db.' },
  playbook: { term: 'Playbook', def: 'A YAML file that lists plays: which servers to target and which tasks to run on them, in order.' },
  'ansible-module': { term: 'Module (Ansible)', def: 'A small ready-made program that does one job on a server, such as installing a package or starting a service.', eg: 'ansible.builtin.apt, ansible.builtin.service' },
  agentless: { term: 'Agentless', def: 'Works without installing any extra helper program (an agent) on the machines it manages.' },
  yaml: { term: 'YAML', def: 'A plain-text format for settings that uses indentation and dashes instead of brackets. Easy for people to read.', eg: 'name: nginx' },
  lts: { term: 'LTS (long-term support)', def: 'A release that gets security and bug fixes for several years, so servers can stay on it without big upgrades.', eg: 'Ubuntu 26.04 LTS' },
  'rolling-release': { term: 'Rolling release', def: 'A distro with no big version jumps: new software arrives all the time, and you stay current by updating often.', eg: 'Arch Linux' },
  'end-of-life': { term: 'End of life (EOL)', def: 'The date after which a software version gets no more updates, including security fixes.' },
  'performance-based-exam': { term: 'Performance-based exam', def: 'An exam where you do real tasks on a real system, and the result is checked, instead of only picking answers.' },
  'home-lab': { term: 'Home lab', def: 'Your own practice setup, often a few virtual machines on a laptop, where you can build, break and fix things safely.' },
};
