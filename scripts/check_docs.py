"""Check local Markdown links, GitHub-style heading anchors, SVG XML and the offer catalog.

Standard library only; Python 3.9+. External URLs and network state are not checked.
"""
from collections import Counter
from html import unescape
from pathlib import Path
import json
import re
import sys
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]


def prose(text):
    # Ignore fenced examples so their placeholder paths are not treated as links.
    return re.sub(r"^(`{3,}|~{3,})[^\n]*\n.*?^\1[ \t]*$", "", text,
                  flags=re.MULTILINE | re.DOTALL)


def anchors(text):
    result = set(re.findall(r'\b(?:id|name)=[\"\']([^\"\']+)', text))
    seen = Counter()
    for heading in re.findall(r'^#{1,6}\s+(.+?)(?:\s+#+)?\s*$', prose(text), re.MULTILINE):
        heading = re.sub(r'!?\[([^]]+)\]\([^)]*\)', r'\1', heading)
        heading = unescape(re.sub(r'<[^>]+>', '', heading)).lower()
        slug = re.sub(r'[^\w\- ]', '', heading).replace(' ', '-')
        index = seen[slug]
        seen[slug] += 1
        result.add(f'{slug}-{index}' if index else slug)
    return result


def references(text):
    text = re.sub(r'`[^`\n]+`', '', prose(text))
    yield from re.findall(r'!?\[[^\]\n]*\]\(<?([^\s)>]+)>?(?:\s+"[^"]*")?\)', text)
    for key, value in re.findall(r'\b(href|src|srcset)=[\"\']([^\"\']+)[\"\']', text):
        if key == 'srcset':
            yield from (item.strip().split()[0] for item in value.split(',') if item.strip())
        else:
            yield value


def check_characters(source, allowed, held, catalog, errors):
    """Each review has an original portrait. Only active reviews can be priced."""
    try:
        data = source.split('<script type="application/json" id="characters">', 1)[1]
        crew = json.loads(data.split('</script>', 1)[0])
    except (IndexError, ValueError) as exc:
        errors.append(f'compare.html: cannot read character list: {exc}')
        return
    if not isinstance(crew, list) or not all(isinstance(c, dict) for c in crew):
        errors.append('compare.html: invalid character list')
        return
    if Counter(c.get('id') for c in crew) != Counter(allowed + held):
        errors.append('compare.html: expected one character for each review')
        return
    if len(set(c.get('name') for c in crew)) != len(crew):
        errors.append('compare.html: duplicate character names')
    for c in crew:
        slug = c['id']
        if not all(c.get(k) for k in ('name', 'role', 'provider', 'num', 'color', 'quote')):
            errors.append(f'{slug}: missing character information')
        if bool(c.get('reason')) != (slug in held):
            errors.append(f'{slug}: only paused services must have a reason')
        if slug in catalog and c.get('provider') != catalog[slug].get('name'):
            errors.append(f'{slug}: character and catalog provider names differ')
        for folder in (ROOT / 'tools/art', ROOT / 'tools/art/thumb',
                       ROOT / 'tools/art/ink', ROOT / 'tools/art/ink/thumb'):
            path = folder / f'{slug}.webp'
            if not path.is_file() or path.read_bytes()[8:12] != b'WEBP':
                errors.append(f'{path.relative_to(ROOT)}: missing or invalid portrait')
    for name in ('mountains.webp', 'brush.woff', 'OFL.txt', 'theme.css'):
        if not (ROOT / 'tools/art/ink' / name).is_file():
            errors.append(f'Missing ink theme asset: {name}')
    # The two interactive views use the same model player and separate controls.
    if source.count('class="motionSwitch"') != 2 or source.count('class="talk"') != 2:
        errors.append('compare.html: missing portrait controls')
    if not (ROOT / 'tools/engine/mochi.js').is_file():
        errors.append('Missing model runtime')
    print(f'Gallery: {len(crew)} characters with full-size art and thumbnails.')
    try:
        script = (ROOT / 'tools/companion.js').read_text(encoding='utf-8')
        rigs, _ = json.JSONDecoder().raw_decode(script.split('const companionRigs = ', 1)[1])
    except (OSError, IndexError, ValueError) as exc:
        errors.append(f'companion.js: cannot read portrait data: {exc}')
        return
    if not isinstance(rigs, dict) or set(rigs) != set(allowed + held):
        errors.append('companion.js: expected one rig per character')
        return
    try:
        poses, _ = json.JSONDecoder().raw_decode(script.split('const illustrationRigs = ', 1)[1])
    except (IndexError, ValueError) as exc:
        errors.append(f'companion.js: cannot read original-art poses: {exc}')
        poses = {}

    def region(box, size):
        return (isinstance(box, list) and len(box) == size
                and all(type(n) in (int, float) and -1380 <= n <= 1380 for n in box)
                and 0 <= box[0] < 920 and 0 <= box[1] < 1380
                and (size == 2 or (box[2] > 0 and box[3] > 0)))

    if not isinstance(poses, dict) or set(poses) != set(rigs) - {'sufe'}:
        errors.append('companion.js: expected one original-art pose for each non-Sufe character')
    else:
        required = {'mouth': 5, 'head': 4, 'neck': 2, 'torso': 4, 'pelvis': 2,
                    'arm': 7, 'prop': 7, 'gem': 2}
        for slug, pose in poses.items():
            for key, size in required.items():
                if not region(pose.get(key), size):
                    errors.append(f'{slug}: invalid original-art {key} coordinates')
            eyes = pose.get('eyes', [])
            if not isinstance(eyes, list) or len(eyes) != 2 or not any(eyes) or any(
                    eye is not None and not region(eye, 5) for eye in eyes):
                errors.append(f'{slug}: invalid original-art eye coordinates')
            for key in ('hair', 'fabric', 'ears'):
                regions = pose.get(key)
                if not isinstance(regions, list) or any(not region(box, 6) for box in regions):
                    errors.append(f'{slug}: invalid original-art {key} zone')
            if not isinstance(pose.get('pose'), str) or not pose['pose'].strip():
                errors.append(f'{slug}: missing original-art pose description')
    for slug, rig in rigs.items():
        folder = ROOT / 'tools/models' / slug
        try:
            model = json.loads((folder / f'{slug}.model3.json').read_text('utf-8'))
            refs = model['FileReferences']
            if not all(model['Interactions'].get(k) for k in ('gem', 'lips', 'prop')):
                errors.append(f'{slug}: missing touch regions')
            if refs['Moc'] != f'{slug}.moc3' or (folder / refs['Moc']).read_bytes()[:4] != b'MOC3':
                errors.append(f'{slug}: missing or invalid Cubism model')
            layers = ['back.webp', 'body.webp', 'head.webp', 'prop.webp', 'silk.png']
            if refs['Textures'] != layers or not all((folder / k).is_file() for k in layers):
                errors.append(f'{slug}: missing model layers')
            for key in layers[:4]:
                data = (folder / key).read_bytes()
                if data[8:16] != b'WEBPVP8X' or not (data[20] & 16):
                    errors.append(f'{slug}: {key} needs a transparency channel')
            if not (folder / 'still.webp').is_file():
                errors.append(f'{slug}: missing static preview')
            physics = json.loads((folder / refs['Physics']).read_text('utf-8'))
            if not physics['PhysicsSettings']:
                errors.append(f'{slug}: empty physics')
            groups = ['Tap', 'Pat', 'Magic', 'Encore']
            scenes = model['Interactions'].get('Scenes', [])
            if slug == 'sufe' and len(scenes) != 12:
                errors.append('sufe: expected 12 selectable reactions')
            if scenes:
                names = [scene['group'] for scene in scenes]
                if names[:4] != groups or len(names) != len(set(names)):
                    errors.append(f'{slug}: invalid reaction order or duplicate group')
                groups = names
                for scene in scenes:
                    file = refs['Motions'][scene['group']][0]['File']
                    if not scene['line'] or not scene['title'] or scene['file'] != file:
                        errors.append(f'{slug}: invalid reaction metadata for {file}')
                    if 'hotspot' in scene and not region(scene['hotspot'], 4):
                        errors.append(f'{slug}: invalid reaction target for {file}')
            durations = {scene['group']: scene['duration'] for scene in scenes}
            for group in ['Idle', *groups]:
                motion = json.loads((folder / refs['Motions'][group][0]['File']).read_text('utf-8'))
                if group in durations and motion['Meta']['Duration'] != durations[group]:
                    errors.append(f'{slug}: duration mismatch for {group}')
                if not motion['Curves'] or motion['Meta']['CurveCount'] != len(motion['Curves']):
                    errors.append(f'{slug}: invalid motion {group}')
        except (OSError, ValueError, KeyError, IndexError, TypeError) as exc:
            errors.append(f'{slug}: cannot load model assets: {exc}')
        lines = rig.get('lines', [])
        if len(lines) != 4 or len(set(lines)) != 4 or not all(lines):
            errors.append(f'{slug}: expected four different replies')
        eyes = rig.get('eyes', [])
        if len(eyes) != 2 or not any(eyes) or any(len(e) != 5 for e in eyes if e is not None):
            errors.append(f'{slug}: invalid eye positions')
        for field, size in [('neck', 2), ('gem', 2), ('lock', 4), ('lips', 5)]:
            if len(rig.get(field, [])) != size:
                errors.append(f'{slug}: invalid {field} coordinates')


    for slug in ('niva', 'flybit'):
        folder = ROOT / 'tools/models' / slug
        try:
            gesture = json.loads((folder / 'gesture.json').read_text('utf-8'))
            artwork = ['astrolabe.webp', 'sky-patch.webp'] if slug == 'niva' else ['airmail.webp']
            if gesture['artwork'] != artwork or any(
                    (folder / file).read_bytes()[8:12] != b'WEBP' for file in artwork):
                errors.append(f'{slug}: missing featured gesture artwork')
            paths = gesture['paths']
            channels = {'StageLift', 'StageReach', 'StageSalute', 'StageBow', 'StageTurn', 'StageWind'}
            for cage in gesture['cages']:
                if (cage['name'] not in channels or not cage['shapes']
                        or any(not paths[part].startswith('M') for part in cage['shapes'])
                        or not 0 < cage['falloff'] <= 260 or cage['travel'] <= 0):
                    errors.append(f'{slug}: invalid featured gesture cage')
            if not all(gesture['hits'].get(k) for k in ('head', 'gem', 'prop')):
                errors.append(f'{slug}: missing featured gesture hit targets')
        except (OSError, ValueError, KeyError, TypeError) as exc:
            errors.append(f'{slug}: cannot load featured gesture configuration: {exc}')


def check_catalog(contents, errors):
    """Keep offers in the calculator consistent with the public directory."""
    readme = contents.get(ROOT / 'README.md', '')
    directory = readme.partition('<a id="providers"></a>')[2]
    active, marker, remainder = directory.partition('<a id="on-hold"></a>')
    if not marker:
        errors.append('README: missing directory or on-hold anchor')
        return

    def ids(text):
        return re.findall(r'\[[^]]+\]\(#([\w-]+)\)', '\n'.join(
            line for line in text.splitlines() if line.startswith('| ')))

    allowed = ids(active)
    held = ids(remainder.partition('<details>')[0])
    entries = re.findall(r'<a id="([\w-]+)"></a>\s+### \d{2} · ', readme)
    if Counter(allowed + held) != Counter(entries) or len(entries) != len(set(entries)):
        errors.append('README: directory must list each numbered review exactly once')

    try:
        source = (ROOT / 'tools/compare.html').read_text(encoding='utf-8')
        data = source.split('<script id="catalog" type="application/json">', 1)[1]
        catalog = json.loads(data.split('</script>', 1)[0])
    except (OSError, IndexError, ValueError) as exc:
        errors.append(f'compare.html: cannot read catalog: {exc}')
        return
    if not isinstance(catalog, dict) or set(catalog) != set(allowed):
        errors.append('compare.html: catalog must contain only and all active providers')
        return
    count = 0
    for slug, item in catalog.items():
        if not isinstance(item, dict) or not all(item.get(k) for k in ('name', 'date', 'note', 'plans', 'source', 'url')):
            errors.append(f'compare.html: missing metadata or plans for {slug}')
            continue
        if bool(item.get('extraLabel')) != bool(item.get('extraUrl')):
            errors.append(f'compare.html: incomplete secondary source for {slug}')
        for key in ('url', 'extraUrl'):
            if key in item and not re.fullmatch(r'https://[^"<>\s]+', item[key]):
                errors.append(f'compare.html: invalid {key} for {slug}')
        if item.get('unit', 'GB') not in ('GB', 'GiB') or not isinstance(item['plans'], list):
            errors.append(f'compare.html: invalid unit or plans for {slug}')
            continue
        for row in item['plans']:
            if not isinstance(row, list) or len(row) not in (3, 4):
                errors.append(f'compare.html: bad plan for {slug}')
                continue
            name, quota, prices = row[:3]
            kind = row[3] if len(row) == 4 else 'normal'
            if (not name or type(quota) is not int or quota <= 0
                    or kind not in ('normal', 'home', 'static', 'pack', 'annual')
                    or not isinstance(prices, list) or not 1 <= len(prices) <= 4
                    or not any(prices)
                    or any(p is not None and (type(p) not in (float, int) or p <= 0)
                           for p in prices)
                    or (kind == 'pack' and len(prices) != 1)
                    or (kind == 'annual' and prices[:3] != [None, None, None])):
                errors.append(f'compare.html: invalid offer for {slug}: {row}')
                continue
            count += sum(p is not None for p in prices)
    check_characters(source, allowed, held, catalog, errors)
    site = 'https://oxwwxo.github.io/VPN-suggestions/'
    for path in ('README.md', 'docs/comparison.md', 'docs/getting-started.md', 'docs/references.md'):
        doc = contents.get(ROOT / path, '')
        if site not in doc or 'tools/compare.html' in doc:
            errors.append(f'{path}: link to the published calculator, not its source')
    badge = ROOT / 'assets/sky/compare-banner.svg'
    counts = {'tools/compare.html': source, 'assets/sky/compare-banner.svg':
              badge.read_text(encoding='utf-8') if badge.exists() else ''}
    for path in ('README.md', 'docs/comparison.md'):
        counts[path] = contents.get(ROOT / path, '')
    for path, text in counts.items():
        if f'{len(allowed)} 家' not in text or f'{count} 种' not in text:
            errors.append(f'{path}: check advertised count of {len(allowed)} providers and {count} offers')
    print(f'Catalog: {len(allowed)} providers, {count} offers, {len(held)} on hold.')


def main():
    documents = sorted(p for p in ROOT.rglob('*.md') if '.git' not in p.parts)
    contents = {}
    errors = []
    for doc in documents:
        try:
            contents[doc] = doc.read_text(encoding='utf-8')
        except UnicodeError as error:
            errors.append(f'{doc.relative_to(ROOT)}: invalid UTF-8: {error}')

    count = 0
    for doc, text in contents.items():
        for href in references(text):
            parsed = urlsplit(unescape(href))
            if parsed.scheme or parsed.netloc:
                continue
            count += 1
            path = unquote(parsed.path)
            target = (doc.parent / path).resolve() if path else doc
            try:
                target.relative_to(ROOT)
            except ValueError:
                errors.append(f'{doc.relative_to(ROOT)}: link leaves repository: {href}')
                continue
            if not target.exists():
                errors.append(f'{doc.relative_to(ROOT)}: missing target: {href}')
                continue
            if parsed.fragment and target.suffix.lower() == '.md' and target in contents:
                if unquote(parsed.fragment) not in anchors(contents[target]):
                    errors.append(f'{doc.relative_to(ROOT)}: missing anchor: {href}')

    check_catalog(contents, errors)
    vectors = sorted(ROOT.rglob('*.svg'))
    for vector in vectors:
        try:
            element = ET.parse(vector).getroot()
            if element.tag != '{http://www.w3.org/2000/svg}svg':
                errors.append(f'{vector.relative_to(ROOT)}: missing SVG namespace')
            if not element.get('viewBox'):
                errors.append(f'{vector.relative_to(ROOT)}: missing viewBox')
        except ET.ParseError as error:
            errors.append(f'{vector.relative_to(ROOT)}: invalid SVG: {error}')

    if errors:
        print('\n'.join(errors))
        return 1
    print(f'Passed: {len(documents)} Markdown files, {count} local links, {len(vectors)} SVG files.')
    print('Scope: local links/anchors, SVG XML and catalog structure; external URLs, prices and service availability are not checked.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
