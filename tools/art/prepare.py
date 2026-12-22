"""Turns raw pictures into web files. python tools/art/prepare.py <theme> [raw name ...]
Reads art/<theme>/web.json: [{"from":"wave-1.jpg","to":"wave","w":1920,"phone":900,"q":80,"trim":true,"grid":[4,2],"names":["cue",...],"box":[l,t,r,b],"sprite":true}]
grid cuts a sheet into cells, left to right and top to bottom. sprite packs the cut cells into one strip of equal squares."""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
theme = sys.argv[1]
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
raw, out = os.path.join(root, 'art', theme, 'raw'), os.path.join(root, 'assets', 'art', theme)
os.makedirs(out, exist_ok=True)

def clean(im):
    # Faint leftovers in the clear area would show as dirt on a coloured page.
    if im.mode != 'RGBA': return im
    a = np.array(im); a[..., 3][a[..., 3] < 10] = 0
    return Image.fromarray(a)

def trim(im):
    box = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox() if im.mode == 'RGBA' else None
    return im.crop(box) if box else im

def save(im, name, job, w=None):
    w = w or job.get('w')
    if w and im.width > w: im = im.resize((w, max(1, round(im.height * w / im.width))), Image.LANCZOS)
    path = os.path.join(out, name + '.webp')
    im.save(path, quality=job.get('q', 80), method=6, alpha_quality=90)
    return f'{name} {im.width}x{im.height} {os.path.getsize(path) // 1024}KB'

def cells(im, cols, rows, n):
    """Even sheets are cut on the grid. Cut-outs are found by their own outline, then read left to right, row by row."""
    if im.mode != 'RGBA':
        return [im.crop((im.width * c // cols, im.height * r // rows, im.width * (c + 1) // cols, im.height * (r + 1) // rows)) for r in range(rows) for c in range(cols)]
    from scipy import ndimage
    small = np.array(im.getchannel('A').resize((im.width // 4, im.height // 4))) > 24
    lab, k = ndimage.label(ndimage.binary_dilation(small, iterations=3))
    area = ndimage.sum(small, lab, range(1, k + 1)); box = ndimage.find_objects(lab)
    big = sorted(np.argsort(area)[::-1][:n]); mid = {i: ((box[i][1].start + box[i][1].stop) / 2, (box[i][0].start + box[i][0].stop) / 2) for i in range(k)}
    owner = {i: i if i in big else min(big, key=lambda b: max(box[b][1].start - mid[i][0], mid[i][0] - box[b][1].stop, 0) + max(box[b][0].start - mid[i][1], mid[i][1] - box[b][0].stop, 0)) for i in range(k)}
    order = sorted(big, key=lambda b: mid[b][1]); step = im.height / 4 / rows / 2; lines = [[order[0]]]
    for b in order[1:]:
        if mid[b][1] - mid[lines[-1][-1]][1] > step: lines.append([])
        lines[-1].append(b)
    a, out = np.array(im), []
    for b in [b for l in lines for b in sorted(l, key=lambda b: mid[b][0])]:
        keep = np.isin(lab, [i + 1 for i in range(k) if owner[i] == b])
        keep = np.array(Image.fromarray(keep.astype('uint8') * 255).resize(im.size, Image.NEAREST)) > 0
        part = a.copy(); part[~keep] = 0; out.append(Image.fromarray(part))
    if len(out) != n: raise SystemExit(f'Found {len(out)} objects, expected {n}')
    return out

def run(job):
    im = Image.open(os.path.join(raw, job['from']))
    im = clean(im.convert('RGBA')) if im.mode in ('RGBA', 'P', 'LA') else im.convert('RGB')
    if 'box' in job: im = im.crop([round(v * s) for v, s in zip(job['box'], (im.width, im.height) * 2)])
    if 'grid' in job:
        parts = [trim(p) for p in cells(im, *job['grid'], len(job['names']))][:len(job['names'])]
        if not job.get('sprite'): return [save(p, n, job) for n, p in zip(job['names'], parts)]
        s = job['w']; strip = Image.new('RGBA', (s * len(parts), s))
        for i, p in enumerate(parts):
            p = p.convert('RGBA'); p.thumbnail((s - 4, s - 4), Image.LANCZOS); strip.paste(p, (i * s + (s - p.width) // 2, (s - p.height) // 2))
        return [save(strip, job['to'], job, strip.width)]
    if job.get('trim'): im = trim(im)
    return [save(im, job['to'], job)] + ([save(im, job['to'] + '-s', job, job['phone'])] if 'phone' in job else [])

jobs = json.load(open(os.path.join(root, 'art', theme, 'web.json'), encoding='utf8'))
if len(sys.argv) > 2: jobs = [j for j in jobs if any(j['from'].startswith(k) for k in sys.argv[2:])]
with ThreadPoolExecutor(4) as pool:
    for lines in pool.map(run, jobs): print('\n'.join(lines))
total = sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out))
print(f'{theme}: {total // 1024} KB in all')
