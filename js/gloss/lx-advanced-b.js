// Glossary terms added by the lx advanced lessons (part b). Same format as js/glossary.js.
export default {
  inode: { term: 'Inode', def: 'A file’s info card in a Linux filesystem. It stores the owner, permissions, size, times, link count and where the data is, but not the file’s name.', eg: 'ls -i shows the inode number next to each name.' },
  'hard-link': { term: 'Hard link', def: 'An extra name for the same inode. Every hard link is an equal name for the file; the data is freed only when the last one is removed.', eg: 'ln notes.txt copy.txt' },
  symlink: { term: 'Symbolic link (symlink)', def: 'A small file that stores the path of another file or folder. If that target is removed, the link “dangles” and leads nowhere.', eg: 'ln -s /var/log/app logs' },
  'page-cache': { term: 'Page cache', def: 'Copies of recently read files that Linux keeps in spare RAM so the next read is fast. The kernel can drop it when programs need the memory.' },
  swap: { term: 'Swap', def: 'Space on a disk (a partition or a file) where Linux can move memory pages it has not used lately, to free RAM. Disk is much slower than RAM.', eg: 'swapon --show' },
  'oom-killer': { term: 'OOM killer', def: 'The part of the Linux kernel that, when memory runs out and nothing more can be freed, stops one process (usually a big one) with SIGKILL so the system survives.' },
  'exit-code': { term: 'Exit code (exit status)', def: 'A number from 0 to 255 that every command returns when it finishes. 0 means success; anything else means some kind of failure.', eg: 'echo $? prints the last one.' },
  'word-splitting': { term: 'Word splitting', def: 'Bash cuts the value of an unquoted variable into separate words at spaces, tabs and newlines. Putting the variable in double quotes stops this.', eg: 'rm "$file" instead of rm $file' },
  'access-log': { term: 'Access log', def: 'A text file where a web server writes one line per request: who asked (IP address), when, for what page, and the status code it answered with.' },
};
