# Coin sort sim

Bots play the real game rules (cut straight out of `dev/index.html`) for many seeded games, to compare rule ideas.
Design and reasoning: [notes/sim-plan.md](../../notes/sim-plan.md).

```
node tools/sim/run.js                                  # today's defaults, 100 seeds, careful / sloppy / greedy
node tools/sim/run.js --runs 300 --bots careful,sloppy
node tools/sim/run.js --compare base,core              # one table per variant, same seeds
node tools/sim/run.js --compare base,adventure,classic # the new-game modes
node tools/sim/run.js --variant oldmagnet --bots dealer
node tools/sim/run.js --set win=8,skew=60              # any Tune setting (keys from DEF in dev/index.html)
node tools/sim/run.js --cap 400                        # stop a game after this many deals (default 1500)
```

```
node tools/sim/campaign.js                       # the whole Campaign, 24 runs, careful bot (6 workers, ~100 s budget)
node tools/sim/campaign.js --runs 36 --budget 500 --only 5,6   # just those chapters, each from a fresh start
node tools/sim/campaign.js --endless 2           # two endless chapters after the 14
node tools/sim/level1.js                         # exhaustive check of the fixed first level
```
`node tools/sim/custom.js --runs 400` plays random level-builder levels to catch crashes and illegal boards (`--from 401` starts at another seed, to run parts at once).

`node tools/sim/timed.js --runs 30 --tempo 1.8,2.6` plays the builder's timed levels with a set number of seconds a move.

Raw results go to `tools/sim/out/` (not committed).

## Files
- `load.js`: cuts the `// RULES` block out of `dev/index.html` and runs it, seeded. Variants patch its source.
- `play.js`: one game loop, mirroring the page (merges after each action, shop after level-up, Deal greyed out when no room).
- `bots.js`: the board score and the bots.
- `variants.js`: named rule changes (settings and/or source patches).
- `run.js`: runs it all and prints the table.
- `campaign.js`: Campaign runs with retries (up to 6, then the chapter is forced past); one row per chapter: first-try clear, tries, boss within its deal limit, median deals per level, board fill at each deal, cash, which level lost. `level1.js`: exhaustive search of the fixed first level.
- `replay.js`: a browser-side before/after check for refactors of `dev/index.html` (see CLAUDE.md).

## Bots
| Bot | Plays |
|---|---|
| careful | Looks 2 moves ahead; deals only when no plan improves the board |
| sloppy | careful, but 25% of its moves are random. careful ÷ sloppy = the **skill gap** |
| greedy | Best single move. Stalls on plateaus, so it's weaker than a person; for reference |
| random | Random sensible moves, deals a third of the time. The floor |
| dealer | Only deals. Sanity check: should die at once (with the old Magnet it ran to level 93) |

All bots buy from the shop with the same priority list, so shop changes compare fairly.

## Columns
- **level p10 / median / p90**: level reached in a bad, typical and good game.
- **best**: average best coin. **deals/lv**: deals per level. **ot-deals**: overtime deals per game.
- **moves/deal**, **items**: items used per game.
- **choices-wide**: share of decisions where the best and worst option score far apart (a wrong move was possible).
- **ends**: `over` (no room), `stuck` (Deal greyed out and nothing helps), `cap` (hit the deal limit).
- **at death**: values on the board, stranded coins (below the dealt band), share dying in overtime.
