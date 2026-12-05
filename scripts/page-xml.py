#!/usr/bin/env python3
"""Line-level PAGE XML for a folder of the fonds: the test of issue #260.

Everything it writes goes to exports/page-xml/<cote>/, which is git-ignored: the
facsimiles are Montpellier's and line-level ground truth is not published while the
rights question (#31) is open. Only the standard library and ImageMagick (`magick`)
are used; no HTR engine, no numpy.

    python3 scripts/page-xml.py segment <cote> <png>...   line boxes -> seg/<page>.json
    python3 scripts/page-xml.py crops   <cote> <png>...   one strip per line -> crops/<page>/
    python3 scripts/page-xml.py xml     <cote> <png>...   seg + align -> xml/<page>.xml
    python3 scripts/page-xml.py overlay <cote> <png>...   boxes drawn -> overlay/<page>.png

segment: the scan is found inside Montpellier's page frame (the dark border), the
handwriting is binarised with a local adaptive threshold (-lat), and the horizontal
projection profile (the ink of each pixel row, from `-scale 1xH!`) is cut into lines
at its valleys. Each line is then trimmed left and right by its vertical profile, and
its baseline is taken where the ink of the line falls under a third of its peak.

align/<page>.json is written by hand or by a reading model looking at the strips of
`crops`: {"page": N, "lines": [{"n": 1, "text": "...", "kind": "text"|"math"|"struck"|
"insert"|"noise", "region": 1}], "regions": {"1": "heading", "3": "marginalia"}}. A
line marked "noise" (bleed-through, a stray
mark, a split of the line above) is dropped from the XML, and so is a struck line
left with empty text; a line whose box is wrong
is listed with "merge": true to join it to the one above.
"""
import json
import subprocess
import sys
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape

# The main checkout, also when run from a worktree: exports/ lives there.
ROOT = Path(subprocess.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'],
                           cwd=Path(__file__).parent, capture_output=True, text=True).stdout.strip()).parent


FONT = '/System/Library/Fonts/Supplemental/Arial.ttf'  # magick has no default font here


def magick(*args):
    r = subprocess.run(['magick', *map(str, args)], capture_output=True)
    if r.returncode:
        sys.exit(f'magick failed: {r.stderr.decode()[:500]}')
    return r.stdout


def size(png):
    w, h = magick('identify', '-format', '%w %h', png).split()
    return int(w), int(h)


def gray(png, *ops):
    """Raw 8-bit grey bytes of the image after the given operations."""
    return magick(png, *ops, '-depth', '8', 'gray:-')


def frame(png):
    """The scan inside Montpellier's page: the bounding box of the dark border, shrunk past it."""
    w, h = size(png)
    # Rows and columns that are mostly black are the frame.
    cols = gray(png, '-colorspace', 'gray', '-scale', f'{w}x1!')
    rows = gray(png, '-colorspace', 'gray', '-scale', f'1x{h}!')
    dark_c = [i for i, v in enumerate(cols) if v < 120]
    dark_r = [i for i, v in enumerate(rows) if v < 120]
    if not dark_c or not dark_r:
        return 0, 0, w, h
    # The frame's inner edge: first light column after the left dark run, etc.
    def inner(dark, n):
        lo = [i for i in dark if i < n // 2]
        hi = [i for i in dark if i >= n // 2]
        a = (max(lo) + 1) if lo else 0
        b = (min(hi)) if hi else n
        return a, b
    x0, x1 = inner(dark_c, w)
    y0, y1 = inner(dark_r, h)
    m = 12  # past the shadow of the edge
    return x0 + m, y0 + m, x1 - x0 - 2 * m, y1 - y0 - 2 * m


def ink(png, box):
    """Binarised ink (1 = ink) of the scan, as a list of rows of bytes."""
    x, y, w, h = box
    raw = gray(png, '-crop', f'{w}x{h}+{x}+{y}', '+repage', '-colorspace', 'gray',
               '-lat', '30x30-8%', '-negate', '-morphology', 'Open', 'Square:1')
    return w, h, [raw[r * w:(r + 1) * w] for r in range(h)]


def smooth(v, k):
    out, s, q = [], 0, []
    for i, a in enumerate(v):
        q.append(a)
        s += a
        if len(q) > 2 * k + 1:
            s -= q.pop(0)
        out.append(s / len(q))
    return out[k:] + [out[-1]] * k


def segment(png):
    box = frame(png)
    w, h, rows = ink(png, box)
    prof = smooth([sum(1 for b in r if b > 127) for r in rows], 3)
    peak = max(prof) or 1
    on = [p > 0.06 * peak for p in prof]
    bands, start = [], None
    for i, v in enumerate(on + [False]):
        if v and start is None:
            start = i
        elif not v and start is not None:
            if i - start >= 10:
                bands.append([start, i])
            start = None
    # Split bands taller than twice the median at their deepest valley.
    med = sorted(b - a for a, b in bands)[len(bands) // 2] if bands else 0
    out = []
    for a, b in bands:
        stack = [(a, b)]
        while stack:
            a2, b2 = stack.pop()
            if med and b2 - a2 > 1.8 * med:
                mid = min(range(a2 + med // 2, b2 - med // 2), key=lambda i: prof[i])
                stack += [(mid, b2), (a2, mid)]
            else:
                out.append((a2, b2))
    lines = []
    for a, b in out:
        colsum = [0] * w
        for r in rows[a:b]:
            for j, px in enumerate(r):
                if px > 127:
                    colsum[j] += 1
        cs = [j for j, c in enumerate(smooth(colsum, 6)) if c > 0.4]
        if not cs:
            continue
        x0, x1 = cs[0], cs[-1]
        rp = prof[a:b]
        top = max(rp)
        base = max(i for i, p in enumerate(rp) if p > top / 3) + a
        X, Y = box[0], box[1]
        lines.append({'x': X + x0, 'y': Y + a, 'w': x1 - x0, 'h': b - a, 'baseline': Y + base})
    for n, l in enumerate(lines, 1):
        l['n'] = n
    W, H = size(png)
    # The image is a page of Montpellier's PDF, named p-<PDF page>.png by pdftoppm.
    pdf_page = int(Path(png).stem.split('-')[-1])
    return {'image': Path(png).name, 'pdfPage': pdf_page, 'imageWidth': W, 'imageHeight': H,
            'scan': dict(zip('xywh', box)), 'lines': lines}


def out(cote, sub):
    d = ROOT / 'exports' / 'page-xml' / cote / sub
    d.mkdir(parents=True, exist_ok=True)
    return d


def page_xml(seg, align, png):
    W, H = size(png)
    byn = {l['n']: l for l in seg['lines']}
    regions = {}
    for a in align['lines']:
        # Noise, and struck lines left unread, have no ground truth to give.
        if a.get('kind') == 'noise' or (not a['text'] and not a.get('merge')):
            continue
        l = dict(byn[a['n']])
        if a.get('merge') and regions:
            prev = regions[max(regions)][-1]
            x0, y0 = min(prev[0]['x'], l['x']), min(prev[0]['y'], l['y'])
            x1 = max(prev[0]['x'] + prev[0]['w'], l['x'] + l['w'])
            y1 = max(prev[0]['y'] + prev[0]['h'], l['y'] + l['h'])
            prev[0].update(x=x0, y=y0, w=x1 - x0, h=y1 - y0, baseline=l['baseline'])
            prev[1]['text'] += ' ' + a['text']
            continue
        regions.setdefault(a.get('region', 1), []).append([l, a])
    pts = lambda x, y, w, h: f'{x},{y} {x + w},{y} {x + w},{y + h} {x},{y + h}'
    body = []
    for r, ls in sorted(regions.items()):
        x0 = min(l['x'] for l, _ in ls)
        y0 = min(l['y'] for l, _ in ls)
        x1 = max(l['x'] + l['w'] for l, _ in ls)
        y1 = max(l['y'] + l['h'] for l, _ in ls)
        kind = align.get('regions', {}).get(str(r), 'paragraph')
        body.append(f'    <TextRegion id="r{r}" type="{kind}">')
        body.append(f'      <Coords points="{pts(x0, y0, x1 - x0, y1 - y0)}"/>')
        for k, (l, a) in enumerate(ls, 1):
            custom = f' custom="structure {{type:{a["kind"]};}}"' if a.get('kind', 'text') != 'text' else ''
            body.append(f'      <TextLine id="r{r}l{k}"{custom}>')
            body.append(f'        <Coords points="{pts(l["x"], l["y"], l["w"], l["h"])}"/>')
            body.append(f'        <Baseline points="{l["x"]},{l["baseline"]} {l["x"] + l["w"]},{l["baseline"]}"/>')
            body.append(f'        <TextEquiv><Unicode>{escape(a["text"])}</Unicode></TextEquiv>')
            body.append('      </TextLine>')
        body.append('    </TextRegion>')
    now = date.today().isoformat() + 'T00:00:00'
    return '\n'.join([
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<PcGts xmlns="http://schema.primaresearch.org/PAGE/gts/pagecontent/2019-07-15">',
        f'  <Metadata><Creator>grothendieck-project scripts/page-xml.py (#260)</Creator><Created>{now}</Created><LastChange>{now}</LastChange></Metadata>',
        f'  <Page imageFilename="{seg["image"]}" imageWidth="{W}" imageHeight="{H}">',
        *body,
        '  </Page>',
        '</PcGts>',
        '',
    ])


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    cmd, cote, pngs = sys.argv[1], sys.argv[2], sys.argv[3:]
    for png in pngs:
        stem = Path(png).stem
        if cmd == 'segment':
            seg = segment(png)
            (out(cote, 'seg') / f'{stem}.json').write_text(json.dumps(seg, indent=1))
            print(f'{stem}: {len(seg["lines"])} lines')
        elif cmd == 'crops':
            seg = json.loads((out(cote, 'seg') / f'{stem}.json').read_text())
            d = out(cote, f'crops/{stem}')
            for l in seg['lines']:
                magick(png, '-crop', f'{l["w"] + 20}x{l["h"] + 10}+{l["x"] - 10}+{l["y"] - 5}', '+repage',
                       d / f'{l["n"]:02d}.png')
            # One contact sheet per page, each strip labelled with its number.
            magick('montage', *sorted(d.glob('[0-9]*.png')), '-tile', '1x', '-geometry', '+0+4',
                   '-label', '%t', '-font', FONT, '-pointsize', '18', d / 'sheet.png')
            print(f'{stem}: {len(seg["lines"])} strips')
        elif cmd == 'xml':
            seg = json.loads((out(cote, 'seg') / f'{stem}.json').read_text())
            align = json.loads((out(cote, 'align') / f'{stem}.json').read_text())
            (out(cote, 'xml') / f'{stem}.xml').write_text(page_xml(seg, align, png))
            print(f'{stem}: xml')
        elif cmd == 'overlay':
            seg = json.loads((out(cote, 'seg') / f'{stem}.json').read_text())
            draw = []
            for l in seg['lines']:
                draw += ['-stroke', 'red', '-fill', 'none', '-draw',
                         f'rectangle {l["x"]},{l["y"]} {l["x"] + l["w"]},{l["y"] + l["h"]}',
                         '-stroke', 'blue', '-draw', f'line {l["x"]},{l["baseline"]} {l["x"] + l["w"]},{l["baseline"]}',
                         '-stroke', 'none', '-fill', 'red', '-font', FONT, '-pointsize', '22', '-draw',
                         f'text {max(0, l["x"] - 34)},{l["y"] + l["h"] - 4} "{l["n"]}"']
            magick(png, '-colorspace', 'sRGB', '-strokewidth', '2', *draw, out(cote, 'overlay') / f'{stem}.png')
            print(f'{stem}: overlay')
        else:
            sys.exit(__doc__)


if __name__ == '__main__':
    main()
