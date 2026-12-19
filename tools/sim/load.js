// Loads the game's rules straight out of index.html (the block between "// RULES" and "// END RULES"), so the
// sim always plays the real game. Each call returns a fresh, independent copy of the rules.
//   const G = loadRules({seed: 1, cfg: {start: 12}});
//   G.newState(); G.doDeal(); G.pourCount(f, t); G.doMove(f, t, n); G.doMerge(); G.isOver(); G.S …
const fs = require('fs');
const path = require('path');

const HTML = path.join(__dirname, '..', '..', 'index.html');
let SRC = null;
function rulesSource() {
  if (SRC) return SRC;
  const html = fs.readFileSync(HTML, 'utf8');
  const a = html.indexOf('// RULES ─'), b = html.indexOf('// END RULES');
  if (a < 0 || b < a) throw new Error('No RULES block in index.html');
  return (SRC = html.slice(a, b));
}

// mulberry32: small, fast, good enough for dealing coins. The replay test (replay.js) uses the same one.
function seeded(seed) {
  let a = seed | 0;
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const EXPORTS = ['DEF', 'ENCH', 'ITEMS', 'ITEMKEYS', 'SHOP', 'GOALS', 'RBN',
  'shapeCfg', 'need', 'tierOf', 'range', 'K', 'V', 'top', 'fits', 'runLen', 'lift', 'ready', 'open', 'isOpen', 'frozen', 'wild',
  'dealValue', 'addCoins', 'par', 'overtime', 'fillPile', 'norm', 'newGoal', 'track', 'levelUps', 'cost', 'shopOk', 'newShop',
  'doBuy', 'doReroll', 'newState', 'pourCount', 'goalEv', 'doMove', 'doDeal', 'doItem', 'mergeable', 'doMerge', 'isOver'];

function loadRules({ seed = 1, cfg = {} } = {}) {
  const body = rulesSource() + `
return {${EXPORTS.join(',')},
  get S(){return S}, set S(v){S=v},
  get C(){return C}, set C(v){C=v},
  get CAP(){return CAP}, get N(){return N}, get ORDER(){return ORDER},
  setRng(f){rng=f}};`;
  const G = new Function(body)();
  G.setRng(seeded(seed));
  G.C = { ...G.DEF, ...cfg };
  G.shapeCfg();
  return G;
}

module.exports = { loadRules, seeded, rulesSource };
