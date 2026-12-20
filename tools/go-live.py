# Mark a whole course live: every lesson ready, the course visible.
# Usage: python3 tools/go-live.py networking
import re, sys, pathlib
tid = sys.argv[1]
p = pathlib.Path(__file__).parent.parent / 'js' / 'courses.js'
s = p.read_text()
start = s.index(f"    id: '{tid}',")
nxt = s.find("\n  {\n    id: '", start)
end = nxt if nxt != -1 else s.index("];\n\nexport function findTopic")
block = s[start:end]
missing = [i for i in re.findall(r"""id: ['"]([a-z0-9-]+)['"], title: (?:'[^']*'|"[^"]*"), mins:""", block) if not (p.parent / 'lessons' / f'{i}.js').exists()]
if missing: sys.exit(f'missing lesson files: {missing}')
block = block.replace('ready: false', 'ready: true').replace('live: false', 'live: true', 1)
p.write_text(s[:start] + block + s[end:])
print(f'{tid}: live, {block.count("ready: true")} lessons ready')
