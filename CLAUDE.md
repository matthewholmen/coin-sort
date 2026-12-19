# Coin sort

An ad-free coin sort / merge puzzle for phones, built as one self-contained page (`index.html`, plain HTML/CSS/JS, no build step). Look (Dec 2026, third pass): minimal isometric. Cream paper, thin ink outlines, three-tone coins (light top, base face, dark side) drawn in one inline SVG. Each of the 15 slots is a groove running front-right to back-left; coins stand on edge with the numbered face toward the viewer, so the top coin is frontmost. Earlier passes Matt rejected: flat pills ("looks like a spreadsheet") and a green-felt skeuomorphic table.

## Live artifact
- Private Claude artifact, slug `4519fb85-8db1-4ca5-800f-f673b80de4b2`: https://claude.ai/artifact/9XuqNftnRYasiLTRo6Xmk5
- To ship a change: edit `index.html` here, then republish it with `publish_files` (slug above, `as: index.html`, base_version from `get_artifact`).
- GitHub (public, for phone testing): repo `matthewholmen/coin-sort`, GitHub Pages from `main` at https://matthewholmen.github.io/coin-sort/. This folder is its own git repo (the home folder is also a repo; don't commit there). To ship: commit and `git push`; Pages redeploys in a minute or two.
- Home-screen icon: a groove of blue/yellow/red coins with a white "1", same isometric style. `tools/icon.py` writes `icon.svg`, then `swift tools/png.swift` renders `apple-touch-icon.png` (180), `icon-192/512.png`, `favicon-32.png`. `manifest.webmanifest` + `apple-mobile-web-app-capable` make the home-screen launch run full screen.
- Local preview: `.claude/launch.json` → `coinsort` (python http.server on port 8799).

## Coin colours
- Late game has values 1–20+ on the board at once, so `PAL` has 20 hand-picked colours. Look-alike families sit far apart (reds 1/8/10/15, blues 2/9/12/18, greens 4/6/11/14/19, yellows 3/13/17). Values 21+ reuse the colours with a gold inner frame on the face.
- Peek: with nothing selected, tapping a buried coin lifts its run for 1.5 s to show its number (Matt's idea).
- Selecting: only the lifted run rises. No outlines, no dimming, no lifting of matching coins elsewhere (Matt tried all three and found them distracting).

## Code layout: rules block (for the sim)
- The game logic sits in one block in `index.html` between `// RULES ─` and `// END RULES`: config (`DEF`, `C`), board shape (`shapeCfg()`), the dealer, goals, level-ups, shop, and the moves `newState`, `pourCount`, `doMove`, `doDeal`, `doItem`, `doMerge`, `doBuy`, `doReroll`, `isOver`. Each changes `S` and returns what to show; the UI (`move`, `merge`, `deal`, `useItem`, `buy`, `newGame`, `checkOver`) wraps them with animation, undo, render and toasts (`said(msgs)`).
- Keep the block free of DOM, `render`, `toast`, `localStorage` and UI state (`sel`, `undo`, `armed`, `goalPop`), and take every random number from `rng()`. `tools/sim/load.js` cuts the block out of the file and runs it in Node, seeded.
- `tools/sim/replay.js` is a before/after check for refactors: in the browser it seeds `Math.random`, zeroes timers, plays a scripted game by clicking and records the saved state after each step. Run it on a copy of the old page and on the new one with the same seeds and compare (old pages save goal progress a step late; strip `goal.p` when comparing against versions before Dec 18 2026). Verified identical over 12 games when the block was made.
- The sim itself: `tools/sim/` (README there; `node tools/sim/run.js`). Results log: `notes/sim-results.md`. Key finding so far: random pours cost nothing (moves are free and unlimited, so they get tidied before the deal), dealing early costs a lot; skill gap ~1×.

## Geometry
- SVG viewBox 360 wide, height from rows; true isometric (30°); `P(o,x,y,z)` projects groove coords (x along the groove, y across the face, z up). Tune `WD`, `HC`, `T` (coin width, height, thickness) and `COLW`/`ROWH` together.

## Tune panel (dev toggles)
- Sliders button in the header opens Tune. "This game": unlock/lock grooves live (locking takes the last unlocked groove in `ORDER` and only if it's empty). "New game settings": columns 3–5, rows 2–4, coins per groove, open at start, deal share %, pile min/max, values per deal, switch chance %, values-rise-every-N-levels, unlock per level. Restart applies them. Saved settings from before the crunch pacing (no `crunch` key) get the new unlock default.
- Settings live in `C` (defaults `DEF`), saved under localStorage `coinsort.cfg`; `applyCfg()` derives board size, `ORDER`, `KEYS` and geometry. Geometry scales with column width; groove length is fixed, so more coins per groove = thinner coins.
- Matt is using this to find the right slots-vs-coins balance (he's asked whether 3×3 is enough challenge). When he settles on numbers, bake them into `DEF`.

## Rules as built (defaults)
- Board 4 columns × 3 rows (12 slots), 10 coins per slot, so it maps onto the keyboard. 9 slots open at start (columns 1–3); the rest open down column 4 (`ORDER`).
- Pacing ("crunch then relief", Dec 18 2026, after Matt found per-level unlocks too easy, "pixel pushing, not puzzle solving"): every `step` (3) levels a new top value arrives, but for `crunch` (2) levels the old lowest value is still dealt too, so there's one extra value to juggle. When the crunch ends the lowest drops out and one groove unlocks (levels 6, 9, 12 by default). Locked grooves show the level they open at. Tune → Unlock grooves: Off / Each level / After crunch. Was 5×3 until Dec 18, 2026.
- Keyboard (desktop): rows map to QWERT, ASDFG, ZXCVB (3×3 = QWE / ASD / ZXC; 4 rows add the number row on top). Matt briefly tried 123/QWE/ASD and went back to letters only = the grooves in board order (`KEYS`); press one to pick up, another to pour. Space deals, Backspace or Cmd/Ctrl+Z undoes, Esc drops the selection. Key labels and the key legend show only with a mouse/trackpad (`pointer:fine`).
- Tap a stack to lift its top run of matching coins, tap an empty slot or matching top to pour as many as fit.
- Deal: 2–5 coins onto 90% of open slots (was 60%), values from `dealValue()`; 45% chance to switch value mid-drop.
- Dealer (Dec 18 2026, after Matt noticed the popular versions keep ~13 values live on 13 slots, deal low values more often, and deal lower when the board is full). `range(level)` gives [lo,hi]: hi = `vals` + tier, lo = `win` (10) values below. Weights: each value up is `skew`% (75) as likely as the one below, so top values mostly arrive by merging. `strand`: values below the window stay in the deal while any are on the board. `mercy`: past half full, values on top of a groove get up to (1+mercy%)× weight. Tune → Dealer. Old saved settings (no `skew` key) drop their share/pmax.
- Why (core-rules sim, smart = 2-move lookahead vs casual = 1-move greedy bot): with the old dealer, both bots died around level 28 (gap 1.1×). The killer was stranded coins: when a value left the window, its leftovers could never reach 10 and clogged groove bottoms on a timer, whatever you did. Keeping stranded values in the deal removed that clock (both bots hit the 160-deal cap). Putting the pressure back with a wide window (10) + mercy + 90% share gave the biggest gap (~1.5×). Low-skew or "spite" dealers alone barely moved it. Sim is in the session scratchpad, not the repo.
- Auto-merge: a slot of 10 identical coins becomes 2 coins of value+1; XP = 10 × new value − 10. Level needs `40 + 30×level` XP.
- Undo: one step, whole state (incl. merges/XP). Deal clears undo.
- Game over: every open slot full and nothing can merge.
- Save: localStorage key `coinsort.v3` (v2 was the 15-slot board) plus `claude.hot` snapshot. Change the key if the save shape changes.

## Experiments (Dec 18 2026, first batch, all toggleable in Tune → Experiments)
- **Bundles** (`bund` %): a dealt pile may start with 3 tied coins. Stored as negative values (`V()` gives the value); they only move as a unit, so every block of same-value bundled coins has a length divisible by 3. `lift(s,room)` is how many top coins can move without splitting a bundle. The strap is drawn once, on the frontmost coin of each bundle.
- **Frozen grooves** (`frz` % per level-up, `ice` merges to thaw): an ice block over a groove; it can't be tapped or dealt to, and every merge anywhere cracks every frozen groove by one. `S.ice[i]`. Never freezes the last 3 unfrozen grooves.
- **Enchanted grooves** (`ench`): two random open grooves at start plus every newly unlocked one. Gold = merge XP ×2, Magnet = deals only drop its own top value, but only while that value is within the dealt band (≤ the top value of `range()`) and never to the 10th coin (Dec 18 2026: Matt reached level 21 and a 25 coin just by pressing Deal, because Magnet fed itself, merged, and fed the next value up). Outside those limits it's dealt to like any groove. (A permanent Wild groove was cut Dec 18: Matt found it let you offload far too easily. It's now the Rainbow item.) `S.ench[i]`, table `ENCH`.
- **Items** (`items`): Smash (remove a top run), +1 (raise a top run by one value), Thaw (clear ice), Rainbow (a groove takes any coin for `RBN` = 3 moves; every move you make counts down; rainbow-striped floor, `S.rb[i]`). One each at start, one random per level-up. `S.items`, table `ITEMS`. Game over waits until no item can help.
- **Level goals** (`goals`: Off / Bonus / Required, default Bonus): one goal per level, shown in a strip under the header. Picked by `newGoal()` from what the board allows: make a coin of the top dealt value, merge N times without dealing (`S.streak`, reset on deal), have N empty grooves at once, merge on an enchanted groove, thaw the ice, move 2 bundles. Never the same type twice in a row. `track(ev)` feeds merges/thaws/bundle moves in; `goalCheck()` handles progress from moves and items. Bonus pays 15+5×level XP plus an item; Required holds the level-up (bar reads "Finish the goal to level up") until it's done. Level-up logic lives in `levelUps()`.
- **Cash, deals per level, shop, deck coins** (Dec 18 2026, after Matt said it's fun but "you can't really make a lot of wrong moves"). A greedy-bot sim (careful vs sloppy play, 300 runs each) died around level 25 either way, and changing values, grooves, deal share or pile size barely moved that: the game ends by attrition, not decisions. So the fix is a decision layer, Balatro-style, rather than tighter numbers:
  - `par` (default 5) deals per level. Past it is overtime: each deal drops +1 coin per pile (up to +3). Unused deals pay $1 at level-up. Deal button shows "N of 5 left" / "Overtime".
  - Cash `S.cash`: $1 per merge, lucky coins +$3, goal done +$3, $4 at start.
  - Shop (`shop` toggle) opens after every level-up: 4 offers from `SHOP` (items, deck coins, upgrades: extra deal, enchant a groove, open a groove), reroll $1 rising by 1. Replaces the free level-up item and the goal's item reward. State in `S.shop` so a reload keeps it.
  - Prices (Dec 18 2026 rebalance, Matt found New groove too easy and +1 underpriced): New groove $12 + $8 per one already bought (`cost()`, count in `S.gbuy`); +1 $7 with a clearer description.
  - Deck button (next to Deal): coin stack with a badge of special coins left to deal this level; tap opens the Your deck sheet (`drawDeck()`), one row per owned kind with how many are still to deal. Hidden when the shop is off.
  - Deck coins in `S.bag`; each level `S.pile` is refilled and one is dealt per deal on top of a pile. Encoded as value + 1000×kind: 1 lucky ($ badge, gold top), 2 twin (+ badge, white top, its merge makes 3 coins), 9 wild (9000, ★, matches anything; `top()` is the first non-wild from the top, `fits()` compares). Wild coins on top of a run can move on their own.
- Old saves are patched by `norm()`; the save key stayed `coinsort.v3`.

## Ideas not built yet
Sound and haptics, combo bonuses for chain merges, hint button, special coins (wild, bomb), daily challenge, per-level goal coin.
Bigger direction (parked): roguelike runs with slot enchantments, consumables, coins-as-a-deck, a shop, heroes and meta progression. See `ROGUELIKE.md`.
Design notes (Dec 18 2026 brain-dump, ranked, with a test order): `notes/README.md`. Run map with bosses, dealer personalities, shop rebalance, hazards, goals, deck viewer, meta, and the sim plan (the sim goes in `tools/sim/` next time, not the scratchpad).
