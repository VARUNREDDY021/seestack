// Glossary terms added by the lx beginner lessons (part b). Same format as js/glossary.js.
export default {
  pager: { term: 'Pager', def: 'A program that shows a long text one screen at a time, so you can scroll and search it.', eg: 'less is a pager: less big.log' },
  'file-permissions': { term: 'File permissions', def: 'The rules on a Linux file that say who may read it, change it or run it: its owner, its group and everyone else.', eg: 'rwxr-xr-x, also written 755' },
  'user-group': { term: 'Group (Linux)', def: 'A named set of users. A file belongs to one group, and the group’s permissions apply to every member.', eg: 'Everyone in the devs group can read the project files.' },
  uid: { term: 'UID (user ID)', def: 'The number Linux uses to identify a user. Permission checks use this number, not the name.', eg: 'root is always UID 0.' },
  superuser: { term: 'Superuser (root)', def: 'The all-powerful Linux user, called root, with UID 0. Programs running as root skip the normal permission checks.' },
  sudoers: { term: 'sudoers', def: 'The rule list, usually /etc/sudoers, that says which users may use sudo and for which commands.' },
  'package-manager': { term: 'Package manager', def: 'A tool that finds, downloads, installs, updates and removes software for you, from trusted repositories.', eg: 'apt on Ubuntu, dnf on Fedora' },
  'software-package': { term: 'Package', def: 'A bundle containing a program, its files and information about what else it needs, ready for a package manager to install.', eg: '.deb on Debian/Ubuntu, .rpm on Fedora' },
  'package-repository': { term: 'Repository (software)', def: 'An online store of packages, usually run by a Linux distribution, that your package manager downloads from.' },
  'package-dependency': { term: 'Dependency', def: 'Another package that a program needs in order to work. Package managers install dependencies automatically.' },
  'package-index': { term: 'Package index', def: 'Your computer’s local catalogue of which packages and versions the repositories offer. sudo apt update refreshes it.' },
};
