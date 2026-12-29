#!/usr/bin/env python3
"""Unpack an Instagram photo zip (posts.json + <code>.jpg) into gallery/."""
import io, json, re, sys, zipfile, pathlib
from PIL import Image

out = pathlib.Path(__file__).resolve().parent.parent / 'gallery'
out.mkdir(exist_ok=True)
index = out / 'posts.json'
posts = {p['code']: p for p in json.loads(index.read_text())} if index.exists() else {}
skipfile = pathlib.Path(__file__).with_name('skip.txt')  # post codes kept off the site
SKIP = set(skipfile.read_text().split()) if skipfile.exists() else set()
RULES = [('Dance', r'\bdanc|choreo|kathak|bollywood'), ('Acting', r'\bfilm\b|\bactor|actress|premiere|festival|\bmovie|\bset\b'),
         ('Collabs', r'\bcollab|\bpartner|#ad\b|sponsor|gifted'), ('Modeling', r'\bmodel|shoot|fashion|runway|\blook\b')]
with zipfile.ZipFile(sys.argv[1]) as z:
    for p in json.loads(z.read('posts.json')):
        code = p['code']
        if code in SKIP or not re.fullmatch(r'[A-Za-z0-9_-]+', code):
            continue
        if f'{code}.jpg' in z.namelist():
            im = Image.open(io.BytesIO(z.read(f'{code}.jpg'))).convert('RGB')
            im.thumbnail((720, 1280))
            im.save(out / f'{code}.jpg', quality=80, optimize=True)
        elif not (out / f'{code}.jpg').exists():
            print('no photo yet for', code)
            continue
        alt = p.get('alt') or ''
        cat = next((c for c, rx in RULES if re.search(rx, alt, re.I)),
                   'Modeling' if p['acct'] == 'smritimodels' else 'Content')
        cap = p.get('caption')
        if cap is None:  # older zips only had Instagram's picture description
            cap = '' if re.match(r'(Photo|Video)\b|May be', alt) else alt
        views = str(p.get('views') or '').replace(',', '')
        n = float(views.rstrip('KM') or 0) * {'K': 1e3, 'M': 1e6}.get(views[-1:], 1)
        if p.get('caption'):
            cat = next((c for c, rx in RULES if re.search(rx, alt + ' ' + cap, re.I)), cat)
        if posts.get(code, {}).get('acct') == 'smritimodels' != p['acct']:
            continue  # cross-posted: keep it under the modeling profile
        posts[code] = {'code': code, 'type': p['type'], 'acct': p['acct'], 't': p['t'], 'cat': cat,
                       'cap': cap.strip(), 'views': views if n > 30000 else ''}
# small copies for the gallery cards (232x290 css px at 2x screens)
(out / 's').mkdir(exist_ok=True)
for f in out.glob('*.jpg'):
    t = out / 's' / f.name
    if not t.exists() or t.stat().st_mtime < f.stat().st_mtime:
        im = Image.open(f).convert('RGB')
        k = min(1, max(520 / im.width, 600 / im.height))
        im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).save(t, quality=80, optimize=True, progressive=True)
rows = sorted(posts.values(), key=lambda p: -p['t'])
index.write_text(json.dumps(rows, separators=(',', ':')))
print(len(rows), 'posts in gallery')
