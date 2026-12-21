#!/usr/bin/env node
// Play many seeded games per bot and variant, print a table, save the raw results.
//   node tools/sim/run.js                               baseline: 100 seeds, careful / sloppy / greedy
//   node tools/sim/run.js --runs 300 --bots careful,sloppy
//   node tools/sim/run.js --variant oldmagnet --bots dealer
//   node tools/sim/run.js --compare base,noshop          one table per variant, same seeds
//   node tools/sim/run.js --set win=8,skew=60           any Tune setting (keys from DEF in dev/index.html)
// Every variant plays the same seeds, so differences between variants are the rule, not the luck of the deal.
const fs = require('fs');
const path = require('path');
const { loadRules } = require('./load.js');
const { playGame } = require('./play.js');
const { BOTS } = require('./bots.js');
const VARIANTS = require('./variants.js');

const args = process.argv.slice(2), opt = {};
for (let k = 0; k < args.length; k++) if (args[k].startsWith('--')) opt[args[k].slice(2)] = args[k + 1]?.startsWith('--') || args[k + 1] == null ? true : args[++k];
const runs = +(opt.runs || 100), seed0 = +(opt.seed || 1), maxDeals = +(opt.cap || 1500);
const bots = (opt.bots || 'careful,sloppy,greedy').split(',');
const names = (opt.compare || opt.variant || 'base').split(',');
const set = Object.fromEntries((opt.set ? String(opt.set).split(',') : []).map(kv => { const [k, v] = kv.split('='); return [k, +v]; }));

const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * (s.length - 1) + 0.5))]; };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const f1 = x => (Math.round(x * 10) / 10).toFixed(1);
const pad = (s, n) => String(s).padStart(n);

const out = { when: new Date().toISOString(), runs, seed0, set, variants: {} };
for (const name of names) {
  const V = VARIANTS[name];
  if (!V) { console.error(`No variant "${name}". Known: ${Object.keys(VARIANTS).join(', ')}`); process.exit(1); }
  const cfg = { ...(V.cfg || {}), ...set };
  console.log(`\n${name}${Object.keys(cfg).length ? '  ' + JSON.stringify(cfg) : ''}  ·  ${runs} seeds from ${seed0}`);
  console.log('bot        level: p10  median  p90   best  deals/lv  ot-deals  moves/deal  items  choices-wide  ends            ms/game');
  const res = {};
  for (const b of bots) {
    if (!BOTS[b]) { console.error(`No bot "${b}". Known: ${Object.keys(BOTS).join(', ')}`); process.exit(1); }
    const games = [], t0 = Date.now();
    for (let s = seed0; s < seed0 + runs; s++) {
      const G = loadRules({ seed: s, cfg, patches: V.patches || [] });
      games.push(playGame(G, BOTS[b](s), { maxDeals }));
    }
    const ms = (Date.now() - t0) / runs, L = games.map(g => g.level);
    const ends = {}; for (const g of games) ends[g.end] = (ends[g.end] || 0) + 1;
    const ch = games.reduce((a, g) => a + g.choices, 0), wide = games.reduce((a, g) => a + g.wide, 0);
    res[b] = { games, median: pct(L, .5), p10: pct(L, .1), p90: pct(L, .9) };
    console.log(`${b.padEnd(10)} ${pad(pct(L, .1), 10)} ${pad(pct(L, .5), 7)} ${pad(pct(L, .9), 5)} ${pad(f1(mean(games.map(g => g.best))), 6)}`
      + ` ${pad(f1(mean(games.map(g => g.deals / g.level))), 9)} ${pad(f1(mean(games.map(g => g.overtimeDeals))), 9)}`
      + ` ${pad(f1(mean(games.map(g => g.moves / Math.max(1, g.deals)))), 11)} ${pad(f1(mean(games.map(g => g.items))), 6)}`
      + ` ${pad(ch ? Math.round(100 * wide / ch) + '%' : '-', 13)}  ${Object.entries(ends).map(([k, v]) => k + ' ' + v).join(', ').padEnd(15)} ${pad(Math.round(ms), 7)}`);
  }
  if (res.careful && res.sloppy) console.log(`skill gap (careful ÷ sloppy median level): ${f1(res.careful.median / res.sloppy.median)}×`);
  // what the board looked like when the careful (or first) bot died
  const d = (res.careful || res[bots[0]]).games.filter(g => g.end !== 'cap');
  if (d.length) console.log(`at death (${res.careful ? 'careful' : bots[0]}): ${f1(mean(d.map(g => g.board.values)))} values on the board, `
    + `${f1(mean(d.map(g => g.board.stranded)))} stranded coins (below the dealt band), ${Math.round(100 * mean(d.map(g => g.inOvertime ? 1 : 0)))}% in overtime, `
    + `${f1(mean(d.map(g => g.open)))} grooves open`);
  out.variants[name] = { cfg, patches: V.patches || [], bots: Object.fromEntries(Object.entries(res).map(([b, r]) => [b, { median: r.median, p10: r.p10, p90: r.p90, games: r.games }])) };
}
const dir = path.join(__dirname, 'out');
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `${names.join('+')}${opt.set ? '_' + String(opt.set).replace(/[=,]/g, '-') : ''}.json`);
fs.writeFileSync(file, JSON.stringify(out));
console.log(`\nsaved ${path.relative(process.cwd(), file)}`);
