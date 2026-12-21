#!/usr/bin/env node
// Checks the puzzle chapters (PZL in dev/index.html): for each puzzle, deals boards from many seeds and reports how often
// the solver accepted one, the fewest pours (par), the move limit, and how long making a board takes.
//   node tools/sim/puzzles.js [--runs 30]
const { loadRules } = require('./load.js');
const args = process.argv.slice(2), runs = +(args[args.indexOf('--runs') + 1] || 30) || 30;
const cfg = { mode: 'puzzle', cols: 3, rows: 2, cap: 10, start: 6, bund: 0, frz: 0, ench: 1, items: 0, goals: 0, shop: 1, par: 0, charms: 0, haz: 0, unlock: 0, puz: 1 };
const G0 = loadRules({ cfg });
console.log('puzzle            par: min  avg  max   limit  unsolved  ms/board (max)');
G0.PZL.forEach((P, n) => {
  if (P.boards) return; // baked boards: node tools/sim/escape.js
  const par = [], lim = [], ms = [];let bad = 0;
  for (let s = 1; s <= runs; s++) {
    const G = loadRules({ seed: s, cfg }), t = Date.now();
    G.puzStart(n);ms.push(Date.now() - t);
    const S = G.S;par.push(S.pz.par);lim.push(S.pz.lim);
    if (G.puzSolve(S.pz.lim) < 0) bad++;
  }
  const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
  console.log(`${(n + 1 + ' ' + P.t).padEnd(18)} ${String(Math.min(...par)).padStart(7)} ${avg(par).padStart(4)} ${String(Math.max(...par)).padStart(4)}   ${avg(lim).padStart(5)}  ${String(bad).padStart(8)}  ${avg(ms).padStart(8)} (${Math.max(...ms)})`);
});
