# Playtest notes (Dec 19 2026)

Matt's notes after playing Adventure mode (first build with modes, run map and bosses). Lightly tidied; *[italic brackets]* are code context added when filing, not Matt's words.

## Bugs
All four fixed Dec 19 (see the end of each line).
- **Copper coin is a free-money exploit.** Move it back and forth between two empty grooves for infinite cash. **Fixed:** each copper coin pays once per deal (`S.cu`).
- **Screen bounces up and down on every move** on the first boss (the Miser). Seems tied to the little panel describing what the Miser does.
- **Gate has the same height glitch.** Its description text is longer than the peek text, so the panel changes height. Same root cause: the hint line under the board grew from 1 to 3 lines and the board shrank to make room. **Fixed:** the hint is always 2 lines tall; the Gate and Trickster rules were shortened to fit.
- **The Frost boss never froze anything** in Matt's run. Check how often it procs. *[Rule: "Each deal freezes a groove", max 3 frozen, `bossOf(S.level)==='frost'` in `doDeal`. ]* Cause: its ice was 2 merges thick and the deal's own auto-merge usually cracked it straight off before you saw it. **Fixed:** the groove it just froze ignores merges until your next move (`S.fz`), and a toast says "The Frost froze a groove".

## Between rounds
- Whatever happens between rounds (power-ups or level-up abilities, not sure which) doesn't stay on screen long enough. Hard to tell what's actually going on.

## Abilities
- **Echo** is cool but a double beat: it rewards scoring on Gold grooves, which are already strong. It should probably do the opposite and trigger when you score on a non-enchanted groove, … *(note cut off here; finish the thought)*
- **Blast that targets the back row.** Check whether one exists already; if not, it could be a good addition. *[Closest today: Dynamite item empties one groove; Bomb deck coin knocks the top coin off each grid neighbour. Nothing row-wide.]*

## Grooves
- **Magnet as a timed groove.** Some grooves already go away after a set number of moves (Rainbow), which is cool. Others could run on a countdown clock instead. The urgency would push you to hit the magnet without planning every move ahead; there's tension there to explore.

## UX
- **Tapping a walled groove from a disallowed row** currently selects that groove's coins, which can't move, so you have to go back and reselect what you had. It should ignore the tap and keep your current selection.

## Terminology
- "Pours" is a weird term. It should probably just be "moves". *[Used in hazard descriptions and hints: Gate, One-way, Wall, Sticky, Lodestone, tray hint.]*

## Visuals
- **Wall graphic** is a little wonky. Need to work out its depth and dimension; there's something to it.
- **Enchanted grooves and special coins are hard to read.**
  - The wild coin is the only legible one, because it has a different symbol.
  - On the others the symbol is too small.
  - Colour is confusing: coin colour already means value, so enchantment can't also use colour.
  - Need another way to mark enchantments: a shape, an aura, or similar.

## Board rules (row/column ideas)
- Walls and the like work on their own, but they could also apply per row or column. That might make the whole thing more of a puzzle.
- Examples: you can only move left or right; a snake path; only evens can jump.

## Bosses
- Beat all 3 bosses. They mostly felt **easier than the non-boss levels**.
- Frost boss: no freezes at all (see Bugs).
- **Make boss fights visually distinct** with a themed background or pattern: icy blue for Frost, or go dark (turn the light grey background dark grey).

## Design direction / inspiration
- **Chip's Challenge.** What Matt liked: building a machine and working with the environment to solve puzzles. There, puzzles basically had one solution; here it's more interesting as a dynamic, somewhat random situation.
- Give players control so they can set up sick combos, while traps and obstacles push back. Gates and walls are great mechanics, and there are more to find. Chip's Challenge is a rich source of environmental ideas.
- **Baba Is You.** Rule-changing mechanics. Stay within the same groove-and-coin mechanics, but let players change how the rules work.

## New mechanic ideas
- **Chain reactions / domino runs** (Chip's Challenge energy, epic bonus feel). Line up a run of 3, 4 or 5 horizontally and something happens; not sure what yet. Worth prototyping to see how it feels. Make it visible, e.g. trace the outline of the run.
- Grooves where merging makes the value go **down** instead of up.
- Things that get **cloned**.
- Things that **move when they merge**.
- Coins that act like the +1 and −1 items.

## Hazards
### One-way
- Powerful: it basically destroys a groove.
- Balance idea: let the player buy hazard removal.
- Visual idea: coins look sunken into the groove.

### Gate
- More annoying than anything, but could get harder as you progress.
- The visual mostly works but needs something more to sell "gate".
- Coins that can't move into the Gate shouldn't be selectable at all, since they can't move anyway.
