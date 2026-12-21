"""Draws the home-screen icon (icon.svg) in the game's isometric style.
Run: python3 tools/icon.py  then  swift tools/png.swift  to render the PNGs."""
import os

S = 1024
INK = '#1d1b26'
PAPER = '#f3e9dc'
SW = 14  # ink stroke width at 1024


def shade(h, to, a):
    n = int(h[1:], 16)
    m = 255 if to else 0
    r, g, b = n >> 16, n >> 8 & 255, n & 255
    f = lambda c: round(c + (m - c) * a)
    return '#%02x%02x%02x' % (f(r), f(g), f(b))


def P(o, x, y, z):
    return (o[0] + .866 * (x - y), o[1] + .5 * (x + y) - z)


def poly(o, pts, fill, sw=SW):
    p = ' '.join('%.1f,%.1f' % P(o, *q) for q in pts)
    return f'<polygon points="{p}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>'


# one groove: x runs along the groove (back-left -> front-right), y across the face, z up
WD, HC, T = 270, 330, 46   # coin width, height, thickness
L = 9 * T + 40             # groove length
coins = ['#2f55d4'] * 2 + ['#f2b422'] * 3 + ['#e4472f'] * 4   # back to front
# centre the drawing: floor corners give x extent, back-top and front-bottom give y extent
_xs = [.866 * (x - y) for x in (-20, L) for y in (-20, WD + 20)]
_ys = [.5 * (x + y) - z for x, y, z in [(0, 0, HC), (-20, -20, 0), (L, WD + 20, 0)]]
o = (S / 2 - (min(_xs) + max(_xs)) / 2, S / 2 - (min(_ys) + max(_ys)) / 2)

out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="{S}" height="{S}">',
       f'<rect width="{S}" height="{S}" fill="{PAPER}"/>']
# groove floor, pale like the board
out.append(poly(o, [[-20, -20, 0], [L, -20, 0], [L, WD + 20, 0], [-20, WD + 20, 0]], '#e2d6c4'))
for j, c in enumerate(coins):
    x0, x1 = j * T, (j + 1) * T
    out.append(poly(o, [[x0, WD, 0], [x1, WD, 0], [x1, WD, HC], [x0, WD, HC]], shade(c, 0, .32)))
    out.append(poly(o, [[x0, 0, HC], [x1, 0, HC], [x1, WD, HC], [x0, WD, HC]], shade(c, 1, .3)))
    out.append(poly(o, [[x1, 0, 0], [x1, WD, 0], [x1, WD, HC], [x1, 0, HC]], c))

# a bold "1" on the front face, drawn as a polygon in face coords (u across, v up) so no font is needed
xf = len(coins) * T
cu, cv = WD / 2, HC / 2
# u runs left-to-right as seen (that's -y in groove coords), v runs up
one = [(-6, -112), (48, -112), (48, 112), (8, 112), (-58, 74), (-58, 26), (-6, 54)]
pts = ' '.join('%.1f,%.1f' % P(o, xf, WD - (cu + u), cv + v) for u, v in one)
out.append(f'<polygon points="{pts}" fill="#fff" stroke="none"/>')
out.append('</svg>')

here = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(here, '..', 'dev', 'icon.svg'), 'w') as f:
    f.write('\n'.join(out) + '\n')
print('wrote icon.svg')
