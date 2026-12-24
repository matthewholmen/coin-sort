#!/usr/bin/env node
// Temple mode's rooms (PZL t1–t5 in dev/index.html): checks them, and finds new boards.
//   node tools/sim/temple.js                 solve every room with the game's own rules, and see how often random tapping gets through
//   node tools/sim/temple.js --find t3       search for boards for that room's layout ([--secs 45] [--seed 1] [--lo 7] [--hi 12] = fewest moves wanted)
// The search uses a small copy of the rules (fast). The layouts to search are in ROOMS below; the game's own are in PZL.
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1] };
const KEY = 99, CAP = 6;
// n = trays, key = the tray the key starts in, exit = the door, gates = [plate, tray it opens, coins], scales = pairs, fill = coins each tray starts with (0 = empty)
const ROOMS = {
  t1: { n: 6, key: 0, exit: 2, gates: [], scales: [], fill: [5, 4, 0, 5, 4, 0], vals: 3 },
  t2: { n: 6, key: 0, exit: 2, gates: [[5, 2, 4]], scales: [], fill: [5, 5, 0, 4, 5, 0], vals: 3 },
  t3: { n: 6, key: 0, exit: 2, gates: [[5, 2, 3], [3, 0, 3]], scales: [], fill: [5, 5, 0, 1, 5, 1], vals: 3 },
  t4: { n: 6, key: 0, exit: 2, gates: [], scales: [[0, 1]], fill: [6, 3, 0, 5, 5, 0], vals: 3 },
  t5: { n: 6, key: 0, exit: 2, gates: [[5, 2, 3], [3, 4, 3]], scales: [[0, 1]], fill: [5, 3, 0, 1, 5, 0], vals: 3 },
};
const runOf = s => { let k = 1; while (k < s.length && s[s.length - 1 - k] === s[s.length - 1]) k++; return k };
const closed = (b, i, R) => R.gates.some(([p, t, n]) => t === i && b[p].length < n) || R.scales.some(([x, y]) => i === x && b[x].length > b[y].length || i === y && b[y].length > b[x].length);
function next(b, R) {
  const out = [];
  for (let f = 0; f < R.n; f++) {
    const s = b[f]; if (!s.length || f === R.exit || closed(b, f, R)) continue;
    const v = s[s.length - 1], r = runOf(s);
    for (let t = 0; t < R.n; t++) {
      if (t === f || t === R.exit && v !== KEY || closed(b, t, R)) continue;
      const d = b[t], room = CAP - d.length; if (!room || d.length && d[d.length - 1] !== v) continue;
      const m = Math.min(r, room), c = b.slice(); c[f] = s.slice(0, -m); c[t] = d.concat(Array(m).fill(v)); c.mg = 0; c.mv = [f, t];
      if (c[t].length === CAP && c[t].every(x => x === v)) { c[t] = [v + 1, v + 1]; c.mg = 1; }
      out.push(c);
    }
  }
  return out;
}
// plain trays are all alike, so their order doesn't matter
const keyer = R => { const sp = new Set([R.exit, ...R.gates.flatMap(g => g.slice(0, 2)), ...R.scales.flat()]), A = [], B = []; for (let i = 0; i < R.n; i++) (sp.has(i) ? A : B).push(i);
  return b => A.map(i => b[i].join('')).join('|') + '/' + B.map(i => b[i].join('')).sort().join('|') };
// fewest moves to the door, or -1 (can't), -2 (too big to say). Gives the way there and how many merges it uses
function solve(b0, R, max = 60000, deep = 30) {
  const key = keyer(R), seen = new Set([key(b0)]); let q = [{ b: b0, up: null }];
  for (let d = 1; q.length && d <= deep; d++) {
    const nq = [];
    for (const x of q) for (const c of next(x.b, R)) {
      const k = key(c); if (seen.has(k)) continue; seen.add(k);
      const y = { b: c, up: x };
      if (c[R.exit].length) { const w = []; let mg = 0; for (let z = y; z.up; z = z.up) { w.unshift(z.b.mv.join('>')); mg += z.b.mg } return { d, way: w, mg, seen: seen.size } }
      nq.push(y); if (seen.size > max) return { d: -2 };
    }
    q = nq;
  }
  return { d: -1, seen: seen.size };
}
// how often random legal moves (never straight back) get the key out within 3 times the fewest moves
function tapping(b0, R, d, rnd, runs = 200) {
  const key = b => b.map(s => s.join('')).join('|'); let w = 0;
  for (let g = 0; g < runs; g++) { let c = b0, last = ''; for (let m = 0; m < 3 * d; m++) { const o = next(c, R).filter(z => key(z) !== last); if (!o.length) break; last = key(c); c = o.find(z => z[R.exit].length) || o[Math.floor(rnd() * o.length)]; if (c[R.exit].length) { w++; break } } }
  return w / runs;
}
const str = b => b.map(s => s.map(v => v === KEY ? 'K' : v).join('')).join(',');
module.exports = { ROOMS, solve, tapping, next, str };
if (require.main === module) {
  const { loadRules, seeded } = require('./load.js');
  if (args.includes('--find')) {
    const id = opt('find'), R = ROOMS[id], rnd = seeded(+opt('seed', 1)), t0 = Date.now(), lo = +opt('lo', 5), hi = +opt('hi', 30), found = []; let n = 0;
    while (Date.now() - t0 < +opt('secs', 45) * 1000) {
      n++; const b = R.fill.map((m, i) => { const s = i === R.key ? [KEY] : []; while (s.length < m) { let v; do v = 1 + Math.floor(rnd() * R.vals); while (v === s[s.length - 1]); for (let k = 1 + Math.floor(rnd() * 3); k-- && s.length < m;) s.push(v) } return s });
      const a = solve(b, R, +opt('max', 60000)); if (!(a.d >= lo && a.d <= hi)) continue;
      // every part has to matter: without the plates or the scales the room must be shorter
      const need = [['gates', []], ['scales', []]].filter(([k]) => R[k].length).map(([k, v]) => { const z = solve(b, { ...R, [k]: v }, 60000); return z.d > 0 ? a.d - z.d : 0 });
      if (need.some(x => x < 1)) continue;
      found.push([a.d, tapping(b, R, a.d, rnd), a.mg, need.join('/'), str(b), a.way.join(' ')]);
    }
    found.sort((x, y) => x[1] - y[1]);
    console.log(`${id}: ${n} boards tried, ${found.length} kept`); for (const f of found.slice(0, +opt('n', 12))) console.log(`${f[0]} moves · tapping ${(f[1] * 100).toFixed(0)}% · merges ${f[2]} · parts save ${f[3]} · ${f[4]} · ${f[5]}`);
  } else {
    // the rooms as built. For each: the fewest moves, whether the game's own moves match the copy above on every position (up to 6000 a room), and the numbers
    const G = loadRules({ cfg: { ...loadRules().modeCfg('temple') } }), KC = 10099, rnd = seeded(1); let bad = 0;
    G.PZL.forEach((P, n) => {
      if (P.ch !== 'Temple') return;
      G.puzStart(n); const r = G.S.pz.r, R = { n: G.S.slots.length, exit: r.exit, gates: r.gates || [], scales: r.scales || [] }, b0 = G.S.slots.map(s => s.map(v => v === KC ? KEY : v)), S0 = JSON.stringify(G.S);
      if (G.CAP !== CAP) { bad++; console.log('wrong number of coins to merge'); }
      const a = solve(b0, R, 2e6, 60), k0 = b => b.map(s => s.join('')).join('|'), seen = new Set([k0(b0)]), q = [b0]; let diff = 0, stuck = 0;
      for (let z = 0; z < q.length && z < 6000; z++) {
        const b = q[z], want = next(b, R).map(k0).sort().join(), got = [];
        const lay = () => { G.S = JSON.parse(S0); G.S.slots = b.map(s => s.map(v => v === KEY ? KC : v)); };
        lay(); const mv = []; for (let f = 0; f < R.n; f++) for (let t = 0; t < R.n; t++) { const m = G.pourCount(f, t); if (m) mv.push([f, t, m]); }
        for (const [f, t, m] of mv) { lay(); G.doMove(f, t, m); while (G.mergeable().length) G.doMerge(); const c = G.S.slots.map(s => s.map(v => v === KC ? KEY : v)); got.push(k0(c)); if (G.puzDone() !== c[R.exit].length > 0) diff++; if (!seen.has(k0(c))) { seen.add(k0(c)); if (!c[R.exit].length) q.push(c); } }
        if (got.sort().join() !== want) diff++; if (!mv.length) stuck++;
      }
      if (a.d !== G.PZL[n].boards[0].split('|')[0] * 1 || diff) bad++;
      console.log(`${P.t.padEnd(13)} fewest ${a.d} (page says ${P.boards[0].split('|')[0]}) · merges on the way ${a.mg} · random tapping ${(tapping(b0, R, a.d, rnd, 3000) * 100).toFixed(1)}% · ${Math.min(q.length, 6000)} positions, ${diff} differ, ${stuck} with no move left\n   ${a.way.join(' ')}`);
    });
    console.log(bad ? `${bad} rooms are wrong` : 'ok'); process.exitCode = bad ? 1 : 0;
  }
}
