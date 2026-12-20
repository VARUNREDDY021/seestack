// Glossary terms added by the lx intermediate lessons (part a). Same format as js/glossary.js.
export default {
  pipe: { term: 'Pipe ( | )', def: 'Joins two commands: the output of the first becomes the input of the second. A chain of them is a pipeline.', eg: 'ls | wc -l' },
  redirection: { term: 'Redirection', def: 'Sending a command’s input or output to a file instead of the keyboard or screen, with symbols like >, >> and <.', eg: 'date > today.txt' },
  stdin: { term: 'stdin (standard input)', def: 'Stream 0: where a command reads its input. Usually your keyboard, unless you redirect it or pipe into it.' },
  stdout: { term: 'stdout (standard output)', def: 'Stream 1: where a command writes its normal results. Usually your terminal screen.' },
  stderr: { term: 'stderr (standard error)', def: 'Stream 2: where a command writes error messages. It also goes to the screen by default, but separately from stdout.' },
  'dev-null': { term: '/dev/null', def: 'A special file that throws away everything written to it. Handy for hiding output you do not need.', eg: 'cmd 2> /dev/null' },
  'regular-expression': { term: 'Regular expression (regex)', def: 'A small pattern language for matching text. For example ^ means “start of the line” and . means “any one character”.' },
  process: { term: 'Process', def: 'A program that is running right now. The same program started twice gives two separate processes.' },
  pid: { term: 'PID (process ID)', def: 'The unique number Linux gives each running process. Commands like kill use it to say which process you mean.' },
  signal: { term: 'Signal', def: 'A short message the system delivers to a process, such as “please stop” (SIGTERM) or “stop now” (SIGKILL).' },
  'background-job': { term: 'Background job', def: 'A command the shell keeps running while giving you the prompt back, started by putting & at the end.', eg: 'sleep 60 &' },
  'environment-variable': { term: 'Environment variable', def: 'A named value (NAME=value) that a process carries and hands a copy of to every program it starts.', eg: 'HOME=/home/asha' },
  'path-variable': { term: 'PATH', def: 'An environment variable holding a list of folders, separated by colons. The shell looks through them, in order, to find the program for a command you type.' },
  'shell-builtin': { term: 'Shell builtin', def: 'A command built into the shell itself rather than stored as a separate program file, such as cd or export.' },
  'text-editor': { term: 'Text editor', def: 'A program for changing plain text files, such as settings files and scripts. nano and vim run inside the terminal.' },
};
