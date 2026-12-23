#!/usr/bin/env node
// Files a sim run's raw games into the research tables (notes/data/*.csv; what the columns mean: notes/data/README.md).
//   node tools/sim/gap.js --set bosses --out /tmp/x.json && node tools/sim/collect.js /tmp/x.json bosses-dec23 [--nums 5]
// Works on --out files from gap.js, slots.js and campaign.js. Running it again with the same test name replaces that test's rows.
const fs = require('fs'), path = require('path');
const [file, test] = process.argv.slice(2), i = process.argv.indexOf('--nums'), nums = i < 0 ? 5 : +process.argv[i + 1];
if (!test) { console.log('collect.js <out.json> <test name> [--nums 5]'); process.exit(1); }
const all = JSON.parse(fs.readFileSync(file, 'utf8')), dir = path.join(__dirname, '../../notes/data');
let table, head, rows;
if (all[0].bot) { table = 'levels'; head = 'test,setup,board,numbers,plans_ahead,seed,result,deals,moves';
  rows = all.map(x => { const m = /^(?:(\d)x(\d))?(?:n(\d+))?:?(.*)$/.exec(x.c), own = x.c[0] === '@';
    return [test, own ? x.c : m[4] || 'plain', own ? '3x4' : `${m[1] || 3}x${m[2] || 3}`, own ? '' : m[3] || nums, { sloppy: '2 (1 in 4 random)', careful: 2, deep: 5 }[x.bot], x.s, { win: 'cleared', full: 'full board', long: 'gave up at 40 deals' }[x.end], x.d, x.mv]; });
} else { table = 'chapters'; head = 'test,setup,seed,chapter,tries,forced,lost_on_level,boss,obstacle,cash_after';
  const row = (setup, seed, r) => [test, setup, seed, r.ch + 1, r.att, r.forced ? 1 : 0, Array.isArray(r.lost) ? r.lost.join(' ') : r.lost ?? '', r.boss ?? '', r.ob ?? '', r.cash ?? ''];
  rows = all.flatMap(x => x.recs ? x.recs.map(r => row(x.c, x.s, r)) : [row('campaign', x.seed, x)]); }
const out = path.join(dir, table + '.csv'); fs.mkdirSync(dir, { recursive: true });
const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').trim().split('\n').slice(1).filter(l => !l.startsWith(test + ',')) : [];
fs.writeFileSync(out, [head, ...old, ...rows.map(r => r.join(','))].join('\n') + '\n');
console.log(`${rows.length} rows → ${path.relative(process.cwd(), out)}`);
