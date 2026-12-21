#!/usr/bin/env node
// Fight every boss (Bosses mode) with a bot and report how many deals it needs, to set the deal limits in BOSS.
//   node tools/sim/bosses.js [--runs 24] [--bot careful] [--limits] [--only conductor,weaver]     --limits plays with the real limits; without it there's no overtime
// Runs in 6 worker processes and stops handing out fights after ~50 s.
const { fork } = require('child_process');
const { loadRules } = require('./load.js'), { playGame } = require('./play.js'), { BOTS } = require('./bots.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
if (process.env.BOSSW) {
  process.on('message', j => {
    if (!j) process.exit(0);
    const G = loadRules({ seed: j.s, cfg: { mode: 'boss', start: 9, bund: 0, frz: 0, goals: 0, shop: 0, charms: 0, haz: 0, unlock: 0, bk: j.k, bact: j.a, vow: {} },
      patches: j.lim ? [] : [["return b?bossLim(b,st)+(st.parx||0)", "return b?99"]] });
    playGame(G, BOTS[j.bot](j.s), { maxDeals: 60 });
    process.send({ id: `${j.k}|${j.a}`, win: G.S.bf.res === 'win', d: G.S.dealsLv, lim: G.BOSS[j.k][2][j.a - 1] });
  });
  process.send('r');
} else {
  const jobs = [], res = {}, t0 = Date.now(), only = arg('only', ''), ks = Object.keys(loadRules().BOSS).filter(k => !only || only.split(',').includes(k));
  for (let s = 1; s <= +arg('runs', 24); s++) for (const k of ks) for (const a of [1, 2, 3]) jobs.push({ s, k, a, bot: arg('bot', 'careful'), lim: process.argv.includes('--limits') });
  let live = 6;
  for (let w = 0; w < 6; w++) {
    const c = fork(__filename, [], { env: { ...process.env, BOSSW: '1' } });
    c.on('message', m => { if (m !== 'r') (res[m.id] ||= []).push(m); c.send(Date.now() - t0 > 50000 ? null : jobs.shift() || null); });
    c.on('exit', () => {
      if (--live) return;
      console.log('boss        limit   act 1: won  deals p25/50/75     act 2                       act 3');
      for (const k of ks) console.log(k.padEnd(12) + [1, 2, 3].map(a => res[`${k}|${a}`]?.[0].lim).join('/').padEnd(9) + [1, 2, 3].map(a => {
        const g = res[`${k}|${a}`] || [], w = g.filter(x => x.win).map(x => x.d).sort((x, y) => x - y), q = p => w.length ? w[Math.floor(p * (w.length - 1) + .5)] : '-';
        return `${w.length}/${g.length}`.padStart(9) + `  ${q(.25)}/${q(.5)}/${q(.75)}`.padEnd(14) + `in limit ${w.filter(d => d <= g[0].lim).length}`.padEnd(13); }).join(''));
      console.log(`${jobs.length} fights not played, ${Math.round((Date.now() - t0) / 1000)} s`);
    });
  }
}
