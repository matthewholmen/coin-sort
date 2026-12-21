# Run map

Today: a shop pops up after every level-up. Matt doesn't love that; it interrupts the loop and makes the shop feel routine.

## Idea: a track of level types
A fixed or semi-random strip of upcoming levels, visible on the level bar, so you can see what's coming and plan for it.

```
1 · 2 · 3 SHOP · 4 · 5 · 6 BOSS · 7 · 8 STRANGER · 9 SHOP · 10 · 11 · 12 BOSS …
```

Node types:
- **Regular**: what we have now.
- **Shop**: the current shop, every 3rd level. Since it's rarer, it can offer 5 items instead of 4 and the cash piles up between visits, so purchases feel bigger.
- **Boss**: every 6th level. A named dealer with one nasty rule for the whole level and a clear target, e.g. "Make a 9 within 6 deals". Win = a big reward (pick 1 of 3 charms, or a free groove). Lose = you keep playing but take a scar (a groove freezes for 3 levels, or the next shop is closed). Don't make a boss loss a game over; the board already does that. See [dealers.md](dealers.md).
- **Stranger / Oracle**: a choice between 2–3 offers, some with a price. Examples:
  - "Take a free charm, or $10."
  - "Give up a groove for the rest of the act; all merges pay double."
  - "Gamble: 50% your top run goes +2, 50% it goes −1."
  - "Trade a deck coin for a rarer one."
  - "Bless a groove (Gold), but curse another (Magnet with no upside)."
- **Elite** (optional, later): a mini-boss you can choose to take on a fork in the path for a better reward.

## Branching (later)
Slay the Spire-style forks: after a shop, choose "two regular levels" or "one elite". Gives a reason to look at your board and decide how greedy to be. Only worth it once the base track is fun.

## Run length and an ending
Endless play makes meta progression hard to hang anything on. Proposal:
- **A run = 3 acts of 6 levels**, each ending in a boss. Act 3's boss is the final boss. Win the run at level 18.
- After winning: Endless mode (keep going, score chase) for people who want it.
- Unlocks/meta come from how far you get (see [deck-and-meta.md](deck-and-meta.md)).

## Open questions
- Does the bar get the track, or a separate strip under the header? (The goal strip lives there now.)
- Do grooves still unlock on the crunch timer, or only from bosses and the shop? Bosses giving a groove is a clean reward and fixes "New groove is too easy to buy".
- How much XP should a boss level need? Probably the same; the boss's rule makes it hard, not the XP.

## Boss idea: count down instead of up (Matt, Dec 20 2026, not built)
Coin sort counts up: deals keep coming and you race to fill a bar. Water sort is the other way round: a fixed set, no deals, done when every tube is empty or one colour. A boss could switch the run into that mode. Three versions:
- **Clear the table**: the boss stops the deals. A fixed board where merges remove coins instead of making new ones; empty it to win.
- **Boss health**: the boss has a pile of, say, 60 coins. Every merge takes 10 off. The bar runs down, deals still come. Smallest to build: the same bar, drawn in reverse.
- **Last deck**: a fixed number of coins left, shown on the Deal button. When it's gone, tidy what remains: every groove empty or one value.
Clear the table is the one that plays differently. It needs a solvable board, and Puzzle mode's solver already checks that for small ones.

**The tension that makes it a boss (Matt, Dec 20 2026).** Which coins do you count down first?
- Your **highest** coins: what's left is low values, a manageable resource you can keep working with.
- Your **lowest** coins: they go now, but you end up being dealt low coins again later.

This only works if deals keep coming during the fight, so it changes the versions above: Clear the table has to keep dealing (or deal from a limited deck, as in Last deck) for the choice to matter. A no-deal board is a pure sorting puzzle without it.

Open questions for when we build it:
- What does a merge do: remove the coins, or turn ten 5s into 4s (a literal count down)? The second makes high coins take many steps to clear, which sharpens the choice.
- What gets dealt: the usual low-heavy mix, or only values you've already cleared? The second makes "clear the lowest first" a real risk.
- Win: empty board, or a set number of coins cleared within the deal limit?
