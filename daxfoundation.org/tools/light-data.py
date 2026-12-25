#!/usr/bin/env python3
"""Builds public/figures/front/light.bin, the two shapes the front page cannot work out by itself:
a human hand and the land of the Earth. Run it only to change them; the result is committed.

  python3 tools/light-data.py <makehuman checkout> <world-atlas land-50m.json> <out.bin> [preview.png]

The hand: from MakeHuman's base mesh, skeleton and shape targets (CC0, github.com/makehumancommunity/
makehuman), blended in equal parts from all six of its young adult bodies, three ancestries by two
sexes, so it is nobody's in particular. The page mirrors it to make the pair. The land: Natural
Earth (public domain), from the world-atlas package.

File: HAND points of 16 bytes (int16 x,y,z reaching; int16 x,y,z at rest; int8 normal x,y,z; uint8
1 = on a contour line), then one bit for each of LAND places of a Fibonacci sphere, set where there
is land. Little endian. 1.0 = 16384. The tip of the reaching index finger is the origin, x runs
along the arm toward it, y is up from the back of the hand, z is toward the thumb.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

HAND, LAND, ONE = 16000, 40000, 16384
rng = np.random.default_rng(1452)


def human(data):
    verts, faces, group = [], [], None
    for l in (data / '3dobjs/base.obj').read_text().splitlines():
        if l.startswith('v '): verts.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): group = l[2:].strip()
        elif l.startswith('f ') and group == 'body':
            f = [int(p.split('/')[0]) - 1 for p in l.split()[1:]]
            faces += [[f[0], f[i], f[i + 1]] for i in range(1, len(f) - 1)]
    v = np.array(verts); macro = data / 'targets/macrodetails'
    def add(name, k):
        for l in (macro / f'{name}.target').read_text().splitlines():
            if l and l[0] != '#':
                i, *d = l.split(); v[int(i)] += k * np.array([float(x) for x in d])
    for sex in ('female', 'male'):
        add(f'universal-{sex}-young-averagemuscle-averageweight', 1 / 2)
        for a in ('african', 'asian', 'caucasian'): add(f'{a}-{sex}-young', 1 / 6)
    skel = json.loads((data / 'rigs/default.mhskel').read_text())
    weights = json.loads((data / 'rigs/default_weights.mhw').read_text())['weights']
    joint = {k: v[i].mean(0) for k, i in skel['joints'].items()}
    bones = {n: (b['parent'], joint[b['head']], joint[b['tail']]) for n, b in skel['bones'].items()}
    return v, np.array(faces), bones, weights


def turn(axis, deg):
    a = np.array(axis, float); a /= np.linalg.norm(a); t = np.radians(deg)
    k = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
    return np.eye(3) + np.sin(t) * k + (1 - np.cos(t)) * k @ k


def pose(v, bones, weights, turns):
    made = {}
    def m(n):
        if n not in made:
            parent, head, _ = bones[n]; r = turns.get(n, np.eye(3))
            own = np.eye(4); own[:3, :3] = r; own[:3, 3] = head - r @ head
            made[n] = (m(parent) if parent else np.eye(4)) @ own
        return made[n]
    out, total = np.zeros_like(v), np.zeros(len(v)); h = np.c_[v, np.ones(len(v))]
    for n, ws in weights.items():
        if n not in bones or not ws: continue
        i = np.array([w[0] for w in ws]); k = np.array([w[1] for w in ws])
        np.add.at(out, i, (h[i] @ m(n)[:3].T) * k[:, None]); np.add.at(total, i, k)
    return np.where(total[:, None] > 0, out / np.maximum(total, 1e-9)[:, None], v)


def frame(bones):
    """The hand's own axes at rest: along the arm, up from the back of the hand, toward the thumb."""
    w = bones['wrist.L'][1]; index, little = bones['finger2-1.L'][1], bones['finger5-1.L'][1]
    x = bones['finger3-1.L'][1] - w; x /= np.linalg.norm(x)
    z = index - little; z -= x * (z @ x); z /= np.linalg.norm(z); y = np.cross(z, x)
    if y[1] < 0: y = -y  # at rest the palms face the floor
    return np.array([x, y, z])


def curl(axes, bends, thumb, wrist):
    """Degrees each finger joint folds toward the palm, index to little."""
    x, y, z = axes; away = np.cross(x, -y)  # turning about this takes the fingers to the palm
    t = {'wrist.L': turn(away, wrist)}
    for f, joints in enumerate(bends, 2):
        for j, deg in enumerate(joints, 1): t[f'finger{f}-{j}.L'] = turn(away, deg)
    for j, deg in enumerate(thumb, 1): t[f'finger1-{j}.L'] = turn(x * .75 + y * .3 - z * .2, deg)
    return t


REACH = dict(bends=[(-8, 4, 4), (10, 22, 14), (18, 28, 18), (22, 30, 18)], thumb=(2, 2, 4), wrist=-14)
REST = dict(bends=[(12, 20, 12), (18, 26, 18), (24, 30, 20), (26, 32, 22)], thumb=(6, 8, 8), wrist=2)


def sample(p, faces, along, n):
    """Points on lines round the arm and fingers, and some between, as (face, weights)."""
    q = p[faces]; area = np.linalg.norm(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), axis=1) / 2
    lines = int(n * .76)
    def pick(m):
        f = rng.choice(len(faces), m, p=area / area.sum()); r = np.sqrt(rng.random(m)); s = rng.random(m)
        return f, np.c_[1 - r, r * (1 - s), r * s]
    f1, w = pick(lines * 12); at = (along[faces[f1]] * w).sum(1)
    near = np.abs((at / .043) % 1 - .5) < .055
    f1, w = f1[near][:lines], w[near][:lines]; f2, w2 = pick(n - len(f1))
    order = rng.permutation(n); mark = np.r_[np.ones(len(f1)), np.zeros(len(f2))]
    return np.r_[f1, f2][order], np.r_[w, w2][order], mark[order]


def land(path):
    topo = json.loads(Path(path).read_text()); sx, sy = topo['transform']['scale']; tx, ty = topo['transform']['translate']
    arcs = [np.cumsum(np.array(a), 0) * [sx, sy] + [tx, ty] for a in topo['arcs']]
    W, H = 4096, 2048; im = Image.new('1', (W, H)); dr = ImageDraw.Draw(im)
    def ring(ids): return np.concatenate([arcs[i] if i >= 0 else arcs[~i][::-1] for i in ids])
    for g in topo['objects']['land']['geometries']:
        for poly in g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]:
            for k, r in enumerate(poly):
                q = ring(r); x = np.unwrap(q[:, 0], period=360)
                if abs(x[-1] - x[0]) > 180: x = q[:, 0]  # Antarctica goes all the way round
                for o in (-360, 0, 360):
                    dr.polygon([((a + o + 180) / 360 * W, (90 - b) / 180 * H) for a, b in zip(x, q[:, 1])], fill=int(k == 0))
    a = np.array(im); i = np.arange(LAND) + .5
    lat = np.degrees(np.arcsin(1 - 2 * i / LAND)); lon = (np.degrees(i * np.pi * (3 - np.sqrt(5))) + 180) % 360 - 180
    return a[((90 - lat) / 180 * H).astype(int).clip(0, H - 1), ((lon + 180) / 360 * W).astype(int) % W]


def main(repo, atlas, out, preview=None):
    v, faces, bones, weights = human(Path(repo) / 'makehuman/data'); axes = frame(bones)
    held = np.zeros(len(v))
    for n, ws in weights.items():
        if n.endswith('.L') and n.startswith(('finger', 'metacarpal', 'wrist', 'lowerarm')):
            np.add.at(held, [w[0] for w in ws], [w[1] for w in ws])
    keep = (held > .5) & ((v - bones['wrist.L'][1]) @ axes[0] > -1.35)
    faces = faces[keep[faces].all(1)]
    home = v @ axes.T; got = []
    for p in (REACH, REST):
        q = pose(v, bones, weights, curl(axes, **p)) @ axes.T
        if not got: tip = q[bones_tip(v, bones)]
        q = q - tip; t = q[faces]; n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        n *= np.sign(np.linalg.det(axes)); got.append((q, n / (np.linalg.norm(n, axis=1)[:, None] + 1e-9)))
    f, w, mark = sample(home, faces, home[:, 0], HAND)
    k = 1 / 1.9
    a, b = [((q[faces[f]] * w[:, :, None]).sum(1) * k).clip(-1.99, 1.99) for q, _ in got]
    na = got[0][1][f]
    print('hand', len(faces), 'faces; size', np.ptp(a, axis=0).round(2))
    rec = np.zeros(HAND, dtype=[('a', '<i2', 3), ('b', '<i2', 3), ('n', 'i1', 3), ('m', 'u1')])
    rec['a'], rec['b'], rec['n'], rec['m'] = np.round(a * ONE), np.round(b * ONE), np.round(na * 127), mark
    bits = land(atlas); print('land', bits.mean().round(3))
    Path(out).write_bytes(rec.tobytes() + np.packbits(bits, bitorder='little').tobytes())
    if preview:
        S = 800; im = np.zeros((S * 2, S * 2), np.uint8)
        for r, (p, view) in enumerate(((a, .35), (b, .35), (a, 1.1), (b, -.5))):
            y, z = p[:, 1] * np.cos(view) - p[:, 2] * np.sin(view), na[:, 2] * np.cos(view) + na[:, 1] * np.sin(view)
            on = z > 0; gx, gy = (r % 2) * S, (r // 2) * S
            im[(gy + S * .5 - y[on] * S * .5).astype(int).clip(gy, gy + S - 1), (gx + S * .95 + p[on, 0] * S * .5).astype(int).clip(gx, gx + S - 1)] = 255
        Image.fromarray(im).save(preview)


def bones_tip(v, bones):
    """The vertex at the end of the index finger."""
    base, end = bones['finger2-3.L'][1], bones['finger2-3.L'][2]; d = end - base; r = (v - end) @ d
    r[np.linalg.norm(v - end, axis=1) > .3] = -9
    return int(r.argmax())


main(*sys.argv[1:])
