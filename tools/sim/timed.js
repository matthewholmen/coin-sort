#!/usr/bin/env node
// Plays the builder's timed levels (the TIMED block in dev/builder.js) at a person's speed: every move takes a set number of seconds, and
// the dealer deals on its own clock. Prints how often each level is won.
//   node tools/sim/timed.js [--runs 60] [--only Dodge] [--tempo 1.2,1.8,2.6]
// BUILDER_JS=file reads the block from another file, for trying variants. Levels run as separate processes, a few at a time, and each stops after 40 s (it then says how many games it got through).
const { fork } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { loadRules } = require('./load.js'), { legalMoves, useful, peek, settle, apply } = require('./play.js'), { score } = require('./bots.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const src = fs.readFileSync(process.env.BUILDER_JS || path.join(__dirname, '../../dev/builder.js'), 'utf8'), TIMED = new Function(src.slice(src.indexOf('const TIMED='), src.indexOf('// END TIMED')) + ';return TIMED')();
const MERGE = .8, LIMIT = 300; // seconds a merge keeps you waiting; a game longer than this counts as not won

function game(level, seed, tempo) {
  const G = loadRules({ seed }); G.C = G.lvlCfg(G.fixLevel(level)); G.shapeCfg(); G.newState(); settle(G);
  const L = G.C.lvl, end = () => G.lvlEnd(), val = G => score(G) + (G.lvlDone() ? 1e5 : 0) + (L.goal.t === 'empty' ? 25 * G.open().filter(i => !G.S.slots[i].length).length : 0);
  const pass = t => { G.S.el += t * 1000; // time goes by, and the dealer may deal
    if (G.lvlNext() <= 0) { if (G.canDealNow()) { G.doDeal(); const m = G.S.merges; settle(G); G.S.el += (G.S.merges - m) * MERGE * 1000; } else G.S.pd = G.S.el; } };
  let r = '';
  while (!(r = end()) && G.S.el < LIMIT * 1000) {
    if (tempo === Infinity) { pass(.5); continue; } // hands off: only watches
    const l = useful(G, legalMoves(G)).map(m => ({ type: 'move', m })), base = val(G); let b = null, bs = base + 1;
    for (const a of l) { const s = peek(G, a, val); if (s > bs) { bs = s; b = a; } }
    if (!b) { pass(.25); continue; }
    // thinking comes first: the deal can land before the hand gets there, and then the move is off
    const d = G.S.dealsLv; pass(tempo); if (G.S.dealsLv !== d) continue;
    const m = G.S.merges; apply(G, b); G.S.el += (G.S.merges - m) * MERGE * 1000;
  }
  return { win: r === 'win', t: G.S.el / 1000, end: r || 'long' };
}
if (process.send) process.on('message', ({ n, runs, tempos }) => {
  const t0 = Date.now(), cols = [...tempos, Infinity], res = cols.map(() => []); let g = 0;
  for (; g < runs && Date.now() - t0 < 40000; g++) cols.forEach((t, k) => res[k].push(game(TIMED[n], 101 + g * 7, t)));
  process.send({ n, g, res: res.map(a => ({ win: a.filter(x => x.win).length / a.length, t: a.filter(x => x.win).map(x => x.t).sort((x, y) => x - y)[a.filter(x => x.win).length >> 1] })) }, () => process.exit());
});
else {
  const runs = +arg('runs', 60), tempos = arg('tempo', '1.2,1.8,2.6').split(',').map(Number), only = arg('only', ''), jobs = TIMED.map((l, n) => n).filter(n => !only || only.split(',').includes(TIMED[n].name));
  const out = [], pct = x => (Math.round(x.win * 100) + '%').padStart(4) + (x.t ? ` ${Math.round(x.t)}s` : '').padEnd(6);
  const show = () => { console.log('level'.padEnd(15) + tempos.map(t => `${t}s a move`.padEnd(14)).join('') + 'hands off'); for (const o of out.sort((a, b) => a.n - b.n)) console.log(TIMED[o.n].name.padEnd(15) + tempos.map((_, k) => pct(o.res[k]).padEnd(14)).join('') + pct(o.res.at(-1)) + (o.g < runs ? ` (${o.g} games)` : '')); };
  const next = () => { const n = jobs.shift(); if (n == null) return; const p = fork(__filename); p.on('message', m => { out.push(m); }); p.on('exit', () => { if (jobs.length) next(); else if (--live === 0) show(); }); p.send({ n, runs, tempos }); };
  let live = Math.min(jobs.length, Math.max(1, Math.min(4, os.cpus().length - 2))); for (let k = live; k--;) next();
}
