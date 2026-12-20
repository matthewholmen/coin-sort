# Bag builder (Dec 19 2026 sketch)

Matt: "you see all of the different kinds of chips that can be dealt. That's kind of your bag." Pay to remove low chips, permanently level up chips, enchant values (evens, odds), change how many chips a merge needs. Start-of-run perks and flaws, like NEO Scavenger's character creation. "This is kind of the most compelling angle to me."

Why it's compelling: the items, charms, deck coins and enchanted grooves are all fun, but each is one more symbol to remember. The rules that land (Gate, Wall, One-way) are the ones that just say *no*, and they make you use your tools. A bag builder can put almost all the power in **one place you already look at: the coin values themselves.** A 7 behaves the same wherever it is, and the bag screen doubles as the rulebook.

## The one big change: the bag is the dealer
Today the dealer is a weighted window of values (`dealValue()`, `range(level)`); you can't see it and can't change it. In this mode the dealer draws from a real bag of chips you own.

- **The bag**: a list of chips, e.g. at the start `1×8, 2×8, 3×6, 4×4` (26 chips). Shown as a row of coin stacks, one per value, with a count.
- **A deal** draws K chips (about 12, roughly what a deal drops now) without replacement, groups them by value, and drops each group onto a groove as a pile. So the bag's shape *is* the pile shape: lots of 3s in the bag means big piles of 3s.
- **Bag cycle**: when the bag is empty, it's refilled from your full list (a "round"). The bag button shows what's still in this round: "14 left: 1×2, 3×5, 4×7".
- **Skill**: knowing what's left in the bag is card counting. "There are seven 4s still coming, keep a groove for them." That's the kind of planning the sim says the game lacks (careful ≈ sloppy today), and it's cheap to sim: the dealer is one function.
- Merged coins don't come from the bag. The bag holds what you're *given*; merging is how you make the rest.

## Pressure: the tide
If nothing adds chips, you'd thin the bag to one value and coast. So every level the dealer pushes chips in.

- **Tide pick** at each level-up: choose 1 of 3 packs; you must take one. Each one is pressure with a sweetener:
  - "+5 fives" (a new top value)
  - "+3 sixes, +$4"
  - "+6 ones" (more of an old value, low risk but it clogs)
  - "+2 lead chips, +1 upgrade token"
- Choosing your pressure is a real decision. It replaces "values rise every 3 levels" with something you chose and can see.
- **Bosses** push a fixed bad pack you can't refuse (the Miser adds six 1s; the Trickster adds face-down chips; the Frost adds ice chips that freeze the groove they land in).

## Spending: the bag shop
The Adventure shop stop becomes the bag shop. Money still comes from merges.

| Action | What it does | Price idea |
|---|---|---|
| **Remove** | Take one chip out of the bag for good | $2, +$1 each time this run |
| **Retire a value** | Remove every chip of one value | $3 per chip, only values at or below your top − 4 |
| **Level up a value** | Every 3 in the bag becomes a 4 (the 3 card merges into the 4 card) | $6 |
| **Short merge** | This value merges at 8 instead of 10 (then 7, floor 6) | $8, rising |
| **Gold value** | Merges of this value pay ×2 XP and +$2 | $7 |
| **Twin value** | Merging this value makes 3 coins, not 2 | $9 |
| **Evens / Odds** | One enchantment on every even (or odd) value, e.g. "evens merge at 9" | $14 |
| **Copy** | Add one more of a chip you choose (useful for perfect 10s) | $1 |

Remove is the Dominion/Balatro thinning move: fewer values in play = fewer colours to juggle = easier sorting. Short merge is the strongest lever in the game (it changes the core rule for one value), so it should be expensive and visible.

## Legibility rule: every upgrade lives on the coin face
The test for any upgrade: can a player read it off the coin without opening a sheet?

- Short merge: tick marks on the coin's rim, one per coin needed (8 ticks = merges at 8). Or a small "8" under the number.
- Gold: the gold rim we already use for 21+ (needs a different 21+ mark then).
- Twin: a second thin outline.
- Evens/Odds: applied to the value, so it shows the same mark as above; the bag screen groups them.
- At most two marks per value. If an upgrade can't be drawn, it doesn't ship.

And the bag screen is the legend: tap a value, it shows "7 · 6 in bag · merges at 8 · Gold".

## Perks and flaws (run start)
NEO Scavenger calls them flaws: you take a handicap and get points to spend on perks. A run starts on a screen with your points (base 3) and two lists.

**Flaws (give points)** — mostly the board blockers Matt likes, now permanent and chosen:
- +1 Walled: a Wall runs between rows 1 and 2 all run.
- +1 Gated: groove A is a Gate all run.
- +2 One-way: two grooves are One-way (break as below).
- +1 Crowded bag: start with four more 1s.
- +2 Big hands: every deal draws 3 more chips.
- +2 No undo.
- +3 Short board: start with 8 grooves open, not 9.
- +1 Look-alikes: 2 and 9 share a colour (both blues). A real "keep it in your head" flaw, use carefully.

**Perks (cost points)**:
- 1: Start with $8.
- 1: Remove two chips before the first deal.
- 2: Ones merge at 8.
- 2: Peek: the next deal's chips are shown before you deal (Forecast, always on).
- 3: Start with 10 grooves open.
- 3: Evens are Gold.

Flaws are also the stakes ladder later: beating the run with 4+ flaw points unlocks the next difficulty; a high score board per flaw total.

## One-way that breaks (also for the current Adventure)
Matt: "it's one way until you level up a coin in that slot." One-way stays one-way until a merge happens *in that groove*, then it breaks and becomes normal. You have to fill it with 10 of a kind, which is exactly the "use your tools" moment (+1, Swap, Sort, Rainbow).

This could become a single rule for every blocker: **a hazard breaks when you merge in its groove.** One rule to learn instead of seven timers. Gate: merge there and it opens. Wall: merge in a walled groove and that section of wall falls. Sticky: merge it free. It also gives the board a goal to read: "that red groove wants ten of something."

## What this mode leaves out
To keep the "fewer symbols" promise, Bag mode drops items, charms, deck coins and enchanted grooves at first. The bag, the board blockers, and the tide are the whole game. Things worth folding back in later, as chips in the bag rather than separate systems:
- Wild and Lead coins become chips you can buy or that the tide pushes in.
- Rainbow / Smash survive as one-shot "tools" that the flaws push you towards.

## Matt's notes on the sketch (Dec 19 2026, later)
- **The bag is a ratio, not a count.** Every value from 1 up is always in the bag, and it keeps growing: start with 1–3 (or 1–5), and each new value reached on the board joins the bag. Lower values come out most often, then less often going up. No fixed number of chips, no running out.
- **Special chips are the one-offs.** Gold, twin and the like are the things you add as single chips; the base values are the ratio.
- **Readable on the coin**: agreed. Maybe make the coins a little thicker so the side has room for marks.
- **Flaws**: not sure he likes them. Maybe they aren't chosen at all, and the board deals them out instead (which is what Adventure's hazard stops already do).

What this changes in the sketch above:
- A ratio bag is close to today's dealer (`dealValue()`: each value up is `skew`% as likely as the one below), minus the window that drops low values. So the base game barely changes, and **the bag screen becomes a view of the ratio and a place to bend it**: "Remove" turns into "weaken" (a value comes out less often) or "retire" (gone from the ratio), and "Copy" into "strengthen". Card counting goes away; that idea depended on a finite bag.
- Thinning matters more with a ratio than it sounds: today the low values never leave (`strand`), so retiring 1s is a real relief you pay for.
- Special chips stay finite: you own N gold chips, they're shuffled in and come out one per deal or so, like today's deck coins (`S.bag`, `S.pile`). The bag screen shows both: the ratio bar for values, and a row of owned one-offs.
- Tide picks fade out: a new value joins by reaching it on the board, which is how the window already moves. Pressure has to come from somewhere else (bosses, board hazards, overtime).
- Value upgrades (short merge, gold value, evens/odds) still fit, as properties of a value in the ratio.

## Built (Dec 19 2026): first prototype
Bag mode in the New game picker. Ratio dealer over 1..top value, starting at 1–3; shop offers on values (Fewer, More, Retire, Short merge, Gold value); "Your bag" sheet; short-merge tag and gold star on the coins. Left out for now: flaws, items, charms, thicker coins. Details in CLAUDE.md under "Bag mode".

## Second pass (Dec 19 2026, after Matt played the prototype)
- The bag is always there, not only at the shop: the deck button opens "Your bag" in Bag mode, and you can spend cash on a value at any time (tap a value, tap a change, tap again to buy).
- The shop is its own thing again, at the shop stop as in Adventure, with the usual items, charms, deck coins and upgrades. Enchanted grooves are back (Matt likes how often they show up). Bag mode = Adventure + the bag.
- Tune → Experiments → "Start at level" (1–30): a new game starts at that level, with the values and opened grooves you'd have by then, to try the bag with more values in it. It doesn't place the map's hazards if you start on a hazard level.

## Scaling and chain reactions (Matt, Dec 19 2026)
Matt: "I'm trying to think about some of the explosive chain reaction and/or exponential or scaling effects. I think scaling effects are good." Ideas so far, as bag changes on a value:
- **Exponential chip**: a value whose merges pay more each time they happen this run (×1.5 per merge, or +1 XP multiplier per merge). Starts weak, gets huge if you keep feeding it; a reason to keep a low value around instead of retiring it.
- **Doubling value**: merging N makes 4 coins of N+1 instead of 2, so one merge sets up the next one. Natural chain fuel.
- **Cascade**: when a merge of this value leaves the groove ready to merge again (the 2 new coins land on 8 matching ones), the second merge pays double. Rewards stacking a groove two merges deep.
- **Compound interest**: each merge of this value raises its own XP by 10 for the rest of the run (a Balatro-style "this joker grows" scaler). The bag sheet shows its current pay.
- **Echo value**: a merge of this value drops one coin of the new value on a neighbouring groove (today's Echo charm, but on a value).
- **Chain bonus across values**: if a merge produces a value that is also Gold/short, the next merge within the same move pays ×2, ×3… (a combo counter shown on the board).
Readability test still applies: each needs a mark on the coin, and the bag sheet row says the current number ("7s: merges pay ×3.4").

## Counters to hazards, and movement rules (Matt, Dec 19 2026, loose notes)
Matt: as the board gets more obstacles and "negative enchantments", the bag could hold power-ups on a value that let those coins ignore them. Each counter answers one hazard, so the build becomes "which hazards do I plan to ignore".
- **Slippery** (vs Sticky): this value never sticks; it can leave a Sticky groove before the deal.
- **Jumpy** (vs Wall): this value can be poured across a Wall.
- **Gatecrasher** (vs Gate): pouring this value doesn't have to go through the Gate first.
- **Climber** (vs One-way): this value can be poured out of a One-way groove.
- **Warm** (vs ice): a merge of this value thaws the nearest frozen groove outright.
- **Stable** (vs Decay): this value never decays.
Mark: a small icon on the coin face, the same icon as the hazard it beats, crossed out or in a different colour, so the match reads at a glance.

**Movement range (very loose):** certain values can only move certain distances. Ideas to make that concrete:
- Each value has a reach in grooves (1s move anywhere, high values only to a neighbour), so big coins are heavy and need to be built where they'll merge.
- Or the reverse as a bag upgrade: "7s move 1 groove further", a value-level Jumpy.
- Distance could be grid steps (up/down/left/right like `nbrs()`) or just "same row/column".
- Readability risk: the player needs to see the reach before tapping, e.g. grooves out of reach dim when you lift coins (the way hazards dim forbidden grooves today).

## Keepers: what Matt likes so far (Dec 19 2026)
- **Echo** feels cool: a merge on a Gold groove drops a free coin of the new value on a neighbour (today a charm, `echo`). Worth keeping and maybe promoting from charm to something you see more often: an Echo groove, or an Echo value in the bag.
- **Gold groove** is a good default: always on the board, not something you have to buy. Simple, visible, one rule (merges here pay ×2).
- **Wall** is a great default too: a plain "no" you plan around, readable at a glance.

What these have in common, as a test for new ones: one rule, drawn on the board, no number to remember, and they make you plan a move or two ahead. More in the same spirit:
- **Positive grooves (like Gold):** Bank (each merge here pays $1 more than the last one here), Spring (a merge here pushes the 2 new coins onto a neighbour with room, an Echo you can aim), Forge (a merge here makes 3 coins, not 2), Safe (never dealt to; a parking spot that costs you a groove).
- **Constraints (like Wall):** Gate, One-way and Sticky already fit. New ones: Narrow (holds 6, not 10, so it can't merge until a short-merge value lives there), Lane (only takes coins from its own column), Mirror (every pour into it also pours one coin into the groove opposite).
- **Echo family (chain reactions):** Echo is the cleanest scaling effect so far because you see it happen. Variants: Echo on a value instead of a groove ("7s echo"), Echo that chains (the echoed coin can complete a merge, which echoes again), Echo that goes in a direction (an arrow on the groove floor, ties into Matt's "motion in a certain direction" idea in board-rules.md).

**Status (Dec 19 2026): built, all three groups at once.** Details in CLAUDE.md ("Keepers").
- Helpful grooves in `ENCH`: Bank, Spring, Forge, Safe, Echo (next to Gold and Magnet). A new game always gets a Gold groove plus one other.
- Blockers in `HAZ` and `ADVHAZ`: Narrow (holds 6), Lane (own column only), Mirror (a pour into it drops a copy on the groove opposite). Lane and Mirror break on a merge in their groove, like One-way; Narrow can't merge, so it stays timed.
- Echo family: Echo groove; Echo value in Bag mode ("Echo 7s", $6 in the bag sheet, a lilac echo badge on the coin face); chains (an echoed or sprung coin that completes a groove merges at once, up to 6 in a row).
- Choices made while building, open to Matt's playtest:
  - Spring and Echo aim automatically (matching top first, else empty; up, down, left, right) and an arrow badge between the grooves shows where they'd land right now. That's the "aim": you prepare the neighbour. A fixed-direction Echo wasn't built.
  - "Opposite" for the Mirror = the far groove of the same row (columns mirrored: 1↔4, 2↔3 on a 4-wide board). It's marked with a dashed red outline and a red mirror badge.
  - Mirror copies are new coins (clutter), not taken from the source: that's what makes it a blocker.
  - Bank pays its bonus on top of the usual $1 per merge: 1st merge there +$1, 2nd +$2…
- Puzzle mode (Dec 20): first tried as one dense board with every groove enchanted ("way too many things"); now chapters of small puzzles that teach one groove at a time, a hand-made first board then solver-checked random ones. Chapter 1 = Echo, Spring, Forge. See CLAUDE.md.
- Still open: whether any of these should become defaults (always on the board) like Gold, and whether the "breaks on a merge" rule should spread to Wall, Gate and Sticky.

## Open questions
- Draw size: fixed (12) or the old "90% of grooves get a pile"? Fixed is easier to count.
- Does the round refill happen at a level-up instead of when empty? Level-up refill is simpler; empty-refill makes counting matter more.
- Does XP stay, or is a level "empty the bag N times"? A level = one bag round is very readable ("finish the bag").
- Can a merged coin go *back* into the bag? ("Bank" a 7: it leaves the board and becomes a chip.) Interesting relief valve, maybe a perk.
- How far should Short merge go? Merges at 6 with a capacity of 10 changes the core puzzle a lot.

## Test order
1. **Sim the bag dealer** with no shop: a fixed starting bag + tide picks chosen at random vs by a simple rule. Does knowing the bag widen careful ÷ sloppy? (Needs a bot that reads the remaining bag; a "careful" bot that does won't be much work.)
2. **Breaking One-way** in today's Adventure: small, self-contained, playtestable now.
3. **Bag screen + Remove + tide picks** in the game as a fourth mode. Playtest.
4. Short merge, Gold, Level up.
5. Perks and flaws screen.
