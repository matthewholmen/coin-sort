# Playtest sim plan

Matt: "a loop where we try out an idea, test it and see how far you get with different dealers, different strategies".

We've already done two rounds of this (both today), but the sim lived in a session scratchpad and is gone. Next time it goes in the repo: `tools/sim/`.

## Shape
- `tools/sim/rules.js`: the core rules (board, pour, merge, deal, level-ups), a copy of the game's logic without the DOM. Later we could make `index.html` load the same file so they can't drift, but the game is one self-contained page today, so a copy is fine to start.
- `tools/sim/dealers.js`: one function per dealer from [dealers.md](dealers.md).
- `tools/sim/bots.js`:
  - **Careful**: 2-move lookahead, scores boards by empty grooves, top-run lengths, buried values.
  - **Casual**: 1-move greedy.
  - **Sloppy**: random legal move, with a bias toward merges.
  - **Shopper** policy for any bot: a fixed priority list (groove > extra deal > charm > item), so shop changes can be compared.
- `tools/sim/run.js`: `node tools/sim/run.js --dealer spite --runs 300` prints a table.

## What it reports
- Level reached: median, 10th and 90th percentile, per bot.
- **Skill gap**: careful median ÷ sloppy median. Today ~1.5×. This is the main number. Higher = choices matter more.
- **Decision density**: share of turns where the best and second-best move differ a lot in lookahead score. Measures "can you make a wrong move".
- Cause of death: full board, stranded values, overtime spiral.
- Boss win rate per bot (once bosses exist). Target roughly: careful wins 80%, sloppy 40%.

## Loop
1. Write the idea as a flag in the sim.
2. Run 300 runs × 3 bots against the baseline.
3. Keep ideas that raise the skill gap or decision density without dropping the careful bot's median a lot.
4. Build the keepers in the game, then playtest by hand. The sim can't tell us what's fun, only what's fair and what has choices.

## Limits
- Bots don't use items well, don't feel tension, and can't play real-time (The Rush).
- Hidden information (The Trickster) needs a bot that tracks what it's seen.
- Good for dealers, hazards, pacing and prices. Weak for goals and anything about feel.
