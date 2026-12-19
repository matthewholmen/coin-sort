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
