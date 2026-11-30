"""Release checks for the upstream framework repository. No network, no writes.

Usage: python docs/upstream/check.py [repository root]

1. Links: relative and root-relative ("/docs/...") links and fragments in every
   Markdown file, outside fenced code. Archived upstream records are skipped.
2. Budget: the byte limits from docs/upstream/maintain-template.md, counted
   with LF line endings.
3. Neutral state: the starter files hold no project state, docs/ holds no
   unexpected entry, the two licence files are identical and no Markdown file
   uses a table.

Exit status 1 when any check fails.
"""
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
errors = []


def rel(path):
    return path.relative_to(root).as_posix()


def size(name):
    return len((root / name).read_bytes().replace(b'\r\n', b'\n'))


def prose(path):
    text = path.read_text(encoding='utf-8-sig')
    return re.sub(r'^(`{3,}|~{3,})[^\n]*\n.*?^\1\s*$', '', text, flags=re.M | re.S)


def anchors(path):
    text = prose(path)
    found = set(re.findall(r'<a\s+id=["\']([^"\']+)', text))
    counts = {}
    for heading in re.findall(r'^#{1,6}\s+(.+?)\s*#*$', text, re.M):
        slug = re.sub(r'[^\w\- ]', '', heading.lower()).replace(' ', '-')
        suffix = counts.get(slug, 0)
        counts[slug] = suffix + 1
        found.add(f'{slug}-{suffix}' if suffix else slug)
    return found


# 1. Links
files = [root / 'AGENTS.md', root / 'README.md']
files += [p for p in sorted((root / 'docs').rglob('*.md'))
          if 'docs/upstream/workstreams/archive/' not in rel(p)]
checked = 0
for source in files:
    text = prose(source)
    for target in re.findall(r'!?\[[^\]\n]*\]\(([^)\n]+)\)', text):
        target = target.split(' "', 1)[0].strip('<>')
        url = urlsplit(target)
        if url.scheme or url.netloc:
            continue
        path = unquote(url.path)
        if not path:
            dest = source
        elif path.startswith('/'):
            dest = (root / path.lstrip('/')).resolve()
        else:
            dest = (source.parent / path).resolve()
        checked += 1
        if not dest.is_relative_to(root) or not dest.exists():
            errors.append(f'link: {rel(source)}: missing or escaping target {target}')
        elif url.fragment and dest.suffix == '.md' and unquote(url.fragment) not in anchors(dest):
            errors.append(f'link: {rel(source)}: missing anchor {target}')
    if re.search(r'^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$', text, re.M):
        errors.append(f'table: {rel(source)} uses a Markdown table')
print(f'links: {len(files)} Markdown files, {checked} local links and fragments')

# 2. Budget
playbooks = ['plan', 'build', 'publish', 'checkpoint', 'close', 'release']
definitions = ['authority', 'statuses', 'evidence', 'documents', 'collaboration']
limits = {'AGENTS.md': 7000, 'README.md': 5000, 'docs/framework/start.md': 2500,
          'docs/upstream/progress-agent.md': 6000}
limits.update({f'docs/framework/{name}.md': 5500 for name in playbooks})
limits.update({f'docs/framework/{name}.md': 6000 for name in definitions})
for name, limit in limits.items():
    actual = size(name)
    print(f'budget: {name} {actual} of {limit}')
    if actual > limit:
        errors.append(f'budget: {name} is {actual} bytes, limit {limit}')
together = sum(size(f'docs/framework/{name}.md') for name in definitions)
print(f'budget: the five definition files together {together} of 16000')
if together > 16000:
    errors.append(f'budget: the five definition files are {together} bytes together, limit 16000')
if (root / 'docs/framework/reference.md').exists():
    errors.append('neutral: docs/framework/reference.md exists; the definition files replaced it')
starters = size('docs/progress-agent.md') + size('docs/context.md')
print(f'budget: starter record plus context {starters} of 4000')
if starters > 4000:
    errors.append(f'budget: starter record plus context is {starters} bytes, limit 4000')

# 3. Neutral state
markers = {
    'docs/progress-agent.md': ['State revision: starter-', 'Status: No active workstream'],
    'docs/progress.md': ['No development work is active', 'starter-'],
    'docs/context.md': ['Status: Not initialized from project evidence', 'Adopted version: Not recorded yet',
                        'Human authorization (reference and date): Not established.'],
    'docs/roadmap.md': ['Status: Not initialized', 'No confirmed outcome or active workstream.'],
    'docs/techdebt.md': ['Status: Not initialized', 'No accepted deferred items yet.'],
}
for name, needles in markers.items():
    text = (root / name).read_text(encoding='utf-8-sig')
    for needle in needles:
        if needle not in text:
            errors.append(f'neutral: {name} lacks the starter text "{needle}"')

allowed = {'context.md', 'progress.md', 'progress-agent.md', 'roadmap.md', 'techdebt.md',
           'framework', 'upstream', 'ops'}
for entry in sorted((root / 'docs').iterdir()):
    if entry.name not in allowed:
        errors.append(f'neutral: unexpected entry docs/{entry.name}')
ops = sorted(p.name for p in (root / 'docs/ops').iterdir())
if ops != ['adopt-framework.md']:
    errors.append(f'neutral: docs/ops holds {ops}, expected only the signpost')
if (root / 'LICENSE').read_bytes().replace(b'\r\n', b'\n') != \
        (root / 'docs/framework/LICENSE').read_bytes().replace(b'\r\n', b'\n'):
    errors.append('neutral: LICENSE and docs/framework/LICENSE differ')
print('neutral: starter files, docs/ entries and licence copies inspected')

print(f'{len(errors)} errors')
for error in errors:
    print(error)
sys.exit(bool(errors))
