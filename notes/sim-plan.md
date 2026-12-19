# Playtest sim plan

Goal: try a rule idea, run a few hundred games with bots that play well, badly and in between, and see whether the idea makes choices matter more, or just makes everyone die sooner. Then build the keepers in the game and playtest by hand.

The two earlier sims (Dec 18) lived in a session scratchpad and are gone. This one lives in the repo, in `tools/sim/`.

## 1. Where the rules come from

The risk with any sim is drift: the sim plays a slightly different game than the real one, and we tune the wrong thing. Today's Magnet bug is a good example: a hand-copied sim would likely have missed it.

**Plan: the sim runs the game's own rules.**
- In `index.html`, gather the pure game logic between two marker comments, `// RULES` and `// END RULES`. It stays one self-contained page; nothing changes for the phone or the artifact.
- Split the three functions that mix rules with animation (`move`, `merge`, `deal`) into a pure part (`doMove(st,f,t,n)`, `doMerge(st)`, `doDeal(st)`) that the UI calls and then animates.
- Random numbers go through one `rng()` the sim can seed, so every variant can be run on the same 300 seeds (same deals, as far as the rules allow). That cuts noise a lot: a difference between two variants is the rule, not luck.
- `tools/sim/load.js` reads `index.html`, cuts out the rules block and runs it in Node. No copy to keep in sync.

The other option is a hand-written copy of the rules in the sim: faster to start (no game refactor), but it drifts. Recommended: the shared block.

## 2. Bots

All bots see the same board a player sees (no peeking at future deals).

| Bot | How it plays | Stands in for |
|---|---|---|
| **Careful** | Looks 2 moves ahead and scores boards (see below). Deals only when no move improves the board. | A thoughtful player |
| **Casual** | Best single move by the same score; deals as soon as nothing obvious is left | Most players, most of the time |
| **Sloppy** | Any sensible move at random (onto an empty groove or a matching top), with a lean toward merges | Pressing buttons |
| **Dealer-only** | Never moves, only deals | Sanity check: should die fast. Today's Magnet bug would have shown up here at once |

Board score (for Careful and Casual): empty grooves, length of top runs, grooves one pour from a merge, penalty for buried low values and for mixed grooves, plus XP.

Only "sensible" moves are considered (onto an empty groove or a matching top, ~5–15 per turn), so a 2-move lookahead stays quick.

Policies layered on any bot:
- **Items**: use Smash / +1 / Thaw / Rainbow when it completes a merge or the board is about to fill.
- **Shop**: a fixed priority list (New groove > Extra deal > Wild coin > items), so shop and price changes can be compared.
- **Goals**: ignored at first (bonus only). Later: Careful adds goal progress to its board score.

## 3. What it measures

Per bot, over N runs:
- **Level reached**: median, plus the 10th and 90th percentile (bad and good runs).
- **Skill gap**: Careful median ÷ Sloppy median. Was ~1.5× in the last sim. The main number: higher = choices matter more.
- **Decision density**: share of turns where the best move beats the second-best by a lot. "Can you make a wrong move here?"
- **Cause of death**: board full of mixed coins, stranded old values, overtime spiral, ice.
- **Pace**: deals and moves per level, time spent in overtime, cash at each shop.
- Later, with the run map: boss win rate per bot. Rough target: Careful 80%, Sloppy 40%.

Output: a table in the terminal, plus `tools/sim/out/<name>.json`. A small report page (charts of level reached per bot, per variant) can come later if the tables get hard to read.

## 4. Running it

```
node tools/sim/run.js                        # baseline: today's defaults, 300 seeds, all bots
node tools/sim/run.js --set win=8,skew=60    # any Tune setting
node tools/sim/run.js --variant spite        # a named idea (dealer, hazard, run map)
node tools/sim/run.js --compare base,spite,miser
```

Variants live in `tools/sim/variants.js`: each is a small patch to the rules (a different dealer function, an extra rule in `doMove`). Ideas that prove out graduate into the game behind a Tune toggle, like the experiments today.

## 5. First experiments, in order

1. **Calibrate.** Baseline with today's defaults. Matt's real runs give a check: if Careful dies at level 8 but Matt usually reaches 18, the bot or the score is off.
2. **Sanity.** Dealer-only bot with the pre-fix Magnet: it should climb forever. Then with the fix: it should die early.
3. **Shop and prices.** Shop on/off, New groove price curve. Is the shop a rescue (everyone lives longer) or a choice (gap grows)?
4. **Dealers** from [dealers.md](dealers.md): Miser, Flood, Spite, Magnet-on-use, Rot, Frost. Keep the 3 with the biggest skill gap as bosses.
5. **Run map**: shop every 3rd level, boss every 6th, with the 3 keepers.
6. **Hazards** from [board-rules.md](board-rules.md): Gate, One-way, Wall.

## 6. What the sim can't tell us

- Whether it's fun, or how anything feels. Bots don't get bored or tense.
- Real-time play (The Rush).
- Hidden coins (The Trickster) need a bot that remembers what it's peeked.
- Goals and items only as well as the simple policies above use them.

So: sim for fairness, pacing and "do choices matter"; hand playtests for fun.

Results so far: [sim-results.md](sim-results.md).

**Bots as built** (differs from section 2): `careful` (2-move planner), `sloppy` (careful + 25% random moves), `hasty` (careful + 5% early deals), `greedy` (1-move, stalls on plateaus), `random`, `dealer`. The skill gap is careful ÷ sloppy.

## 7. Build steps

1. ✓ Gather the rules block in `index.html` and split `move` / `merge` / `deal`. Check the game plays the same (a seeded test game, before and after). *Done Dec 18: 12 replays identical; `tools/sim/load.js` loads the block in Node.*
2. ✓ `load.js` + a seeded RNG + one game loop. Dealer-only bot first.
3. ✓ Bots and the board score.
4. ✓ Baseline. Calibration against Matt's real runs still to do.
5. ✓ Item and shop policies (simple).
6. Variants, starting with dealers.
