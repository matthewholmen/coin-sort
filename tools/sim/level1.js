#!/usr/bin/env node
// Campaign level 1 (the fixed board): checks with the real rules that no order of moves can get stuck.
//   node tools/sim/level1.js
// Explores every board reachable with doMove / doMerge from the start (trays are interchangeable here, so boards are compared
// with their trays sorted), then checks that (a) the game is never over, and (b) every board can still reach "make a 4".
const { loadRules } = require('./load.js');
const G = loadRules({ seed: 1 });
G.C = { ...G.modeCfg('campaign') }; G.shapeCfg(); G.newState();
const start = JSON.stringify(G.S);
const key = S => JSON.stringify(G.open().map(i => S.slots[i].join('')).sort());
const seen = new Map(), edges = new Map(), wins = new Set(), stack = [start];
let over = 0, maxCoins = 0;
seen.set(key(G.S), start);
while (stack.length) {
  const cur = stack.pop(), k = key(JSON.parse(cur)), out = [];
  G.S = G.norm(JSON.parse(cur));
  if (G.isOver()) over++;
  for (const f of G.open()) for (const t of G.open()) {
    G.S = G.norm(JSON.parse(cur));
    const n = G.pourCount(f, t); if (!n) continue;
    G.doMove(f, t, n);
    while (G.mergeable().length) G.doMerge();
    if (G.S.level > 1) { wins.add(k); out.push('WIN'); continue; }
    const s = JSON.stringify(G.S), k2 = key(G.S);
    out.push(k2);
    if (!seen.has(k2)) { seen.set(k2, s); stack.push(s); }
  }
  edges.set(k, out);
}
// backward: which boards can reach a win?
let good = new Set(wins), grew = true;
while (grew) { grew = false; for (const [k, o] of edges) if (!good.has(k) && o.some(x => x === 'WIN' || good.has(x))) { good.add(k); grew = true; } }
const bad = [...seen.keys()].filter(k => !good.has(k));
console.log(`${seen.size} boards reachable, ${wins.size} of them one move from the win, ${over} with the game over, ${bad.length} that can't reach the win`);
// shortest win
let d = new Map([[key(JSON.parse(start)), 0]]), q = [key(JSON.parse(start))], best = null;
while (q.length && best == null) { const k = q.shift(); for (const x of edges.get(k)) { if (x === 'WIN') { best = d.get(k) + 1; break } if (!d.has(x)) { d.set(x, d.get(k) + 1); q.push(x) } } }
console.log(`fewest moves to make a 4: ${best}`);
if (over || bad.length) { console.log('FAIL', bad.slice(0, 3)); process.exit(1); }
console.log('ok');
