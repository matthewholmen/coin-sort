#!/usr/bin/env node
// Draws the home-screen icon and the link preview with the game's own tray and coins (the drawing code is cut out of
// dev/index.html, so they follow the look), then renders them with headless Chrome. The live icons go to the root (paper), the
// dev ones to dev/ (dark, so the two home-screen apps are easy to tell apart). The link preview goes to dev/. Run: node tools/icon.js
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const DEV = path.join(__dirname, '..', 'dev'), CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const lines = fs.readFileSync(path.join(DEV, 'index.html'), 'utf8').split('\n');
const one = s => { const l = lines.filter(x => x.startsWith(s)); if (l.length !== 1) throw new Error(`${l.length} lines start with "${s}"`); return l[0]; };
const fn = s => { const a = lines.findIndex(x => x.startsWith(s)); let b = a; for (;;) { const t = lines.slice(a, b + 1).join('\n'); try { new Function(t); return t; } catch (e) { if (++b > a + 40) throw new Error('cannot cut out ' + s); } } };
const G = new Function([one('const WD='), "const INK='" + lines.join('\n').match(/INK='(#\w+)'/)[1] + "';", fn('const PAL=['), one('const pal='), one('const P=(o'), one('const pts='), one('const line='), one('const flat='), fn('function sw('), 'return {WD,HC,L,TRAY,INK,pal,P,sw};'].join('\n'))();
const { WD, HC, L, TRAY, INK, pal, P, sw } = G, T = L / 10, O = [0, 0], PALE = ['#efe5c2', '#fffdf2', '#e3d6ac'], PAPER = '#fffbe8', NIGHT = '#2b2933'; // NIGHT = behind the dev icon

const tray = () => sw(O, 'z', -TRAY, 0, [-4, L + 4, -4, WD + 4], 8, PALE[0], PALE[1], PALE[2], { w: 2.2 });
// digits as thick round strokes, so the icon needs no font. (u across, v up, from the middle of the face)
const DIGIT = { 1: ['M-4 7L2 11.500V-11.500', 4], 0: ['M0 11.500C5 11.500 7 7 7 0S5-11.500 0-11.500S-7-7-7 0S-5 11.500 0 11.500Z', 7], 2: ['M-6.500 6.500C-6 10-3 11.500 0 11.500C4 11.500 6.500 9 6.500 5.500C6.500 0-4-4-6.500-11.500H7', 7] };
const num = (x, s) => { const [cx, cy] = P(O, x, WD / 2, HC / 2), k = s.v > 9 ? .92 : 1.15, us = s.v === 10 ? [-8.5, 7.5] : [0];
  return `<g transform="translate(${cx} ${cy}) matrix(.866 -.5 0 -1 0 0) scale(${k})" fill="none" stroke="${pal(s.c)[1]}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round">${String(s.v).split('').map((d, i) => `<path transform="translate(${us[i]} 0)" d="${DIGIT[d][0]}"/>`).join('')}</g>`; };
// pile: [[colour value, coins], …] back to front; n = the number on the front coin
const pile = (runs, n) => { let j = 0, g = ''; for (const [c, k] of runs) for (let q = 0; q < k; q++, j++) { const [f, , sd] = pal(c); g += sw(O, 'x', j * T, (j + 1) * T, [0, WD, 0, HC], 9, f, sd, f, { w: 2.2, sep: q ? 1.2 : 2.2, capw: 2.2 }); }
  return g + num(j * T, { v: n, c: runs.at(-1)[0] }); };
const full = tray() + pile([[2, 3], [3, 3], [1, 4]], 10);
const icon = (R = 80, bg = PAPER) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${18.5 - R} ${10.5 - R} ${2 * R} ${2 * R}"><rect x="-200" y="-200" width="500" height="500" fill="${bg}"/>${full}</svg>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tenfold-icon-'));
const shot = (name, w, h, body, css = '') => { const f = path.join(tmp, path.basename(name) + '.html');
  fs.writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden;background:${PAPER}}svg{display:block;overflow:visible}${css}</style>${body}`);
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${path.join(tmp, 'profile')}`, '--virtual-time-budget=2000', `--window-size=${w},${h}`, `--screenshot=${path.resolve(DEV, name)}`, 'file://' + f], { stdio: 'ignore', timeout: 30000 }); console.log('wrote', path.basename(name)); };
// a small window can be clamped by Chrome, so everything is drawn at 1024 and scaled down with sips
for (const [dir, bg] of [[path.join(DEV, '..'), PAPER], [DEV, NIGHT]]) {
  const big = path.join(tmp, 'big.png'), small = path.join(tmp, 'small.png');
  fs.writeFileSync(path.join(dir, 'icon.svg'), icon(80, bg) + '\n');
  shot(big, 1024, 1024, icon(80, bg).replace('<svg ', '<svg width="1024" height="1024" '));
  shot(small, 1024, 1024, icon(66, bg).replace('<svg ', '<svg width="1024" height="1024" '));
  for (const [n, px, src] of [['apple-touch-icon.png', 180, big], ['icon-192.png', 192, big], ['icon-512.png', 512, big], ['favicon-32.png', 32, small]])
    execFileSync('sips', ['-z', px, px, src, '--out', path.join(dir, n)], { stdio: 'ignore' });
}

// link preview, 1200×630: two trays and the name
const at = (x, y, g) => `<g transform="translate(${x} ${y})">${g}</g>`;
shot('preview.png', 1200, 630, `<div class="t"><h1>Tenfold</h1><p>Sort coins into trays. Ten matching coins become two of the next number.</p></div>
<svg class="a" width="560" height="560" viewBox="-46 -62 194 194">${at(66, -3, tray() + pile([[3, 4], [2, 3]], 2))}${at(0, 46, full)}</svg>`,
  `@font-face{font-family:DM;font-weight:100 1000;src:url("file://${path.join(DEV, 'dm-sans.woff2')}")}body{font-family:DM;color:${INK}}.t{position:absolute;left:80px;top:178px;width:520px}h1{font-size:120px;font-weight:800;letter-spacing:-.03em;line-height:1}p{margin-top:26px;font-size:34px;line-height:1.3;font-weight:500;opacity:.7}.a{position:absolute;right:30px;top:35px}`);
fs.rmSync(tmp, { recursive: true });
