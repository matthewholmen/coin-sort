# Campaign playtest notes (Dec 22 2026)

Matt's notes from playing to about chapter 7, checked against the code. *Fixed* = built in `dev/`, not shipped yet.
Some notes seem to come from the other modes: the campaign has no Bank tray, and it already sweeps coins and obstacles after a boss.

## Fixed in dev
| Note | What changed |
|---|---|
| Obstacles vanish partway through a level (ch. 7, level 3) | Not a glitch: any 3 merges broke every obstacle, so the theme was gone halfway. A chapter's own obstacle now stays for all of level 3. Borrowed ones still break. Exceptions: ice still melts, and a Dispenser still breaks (its free coins would never end) |
| One of each special tray | True in every mode, for rewards, upgrades and the Key coin. Old saves keep their doubles. Every chapter hands out its own kind, so "Upgrade a tray" had nothing left to sell in the campaign and is gone from that shop |
| Merges hold up play | Tap, deal or use an item during a merge and it finishes at once. Left alone, the animation plays as before. The sweep after a boss still plays (1.3 s) |
| Dark mode | Follows the phone; Menu → Dark mode switches it on or off |

Effect on difficulty (careful bot, 24 runs, first-try clear, act 1 / 2 / 3): 91 / 62 / 32% before, 83 / 48 / 21% after. Cash on hand in chapter 7: $218 before, $150 after. No numbers were retuned.

## Answers
- **Is money a damage buffer?** No. Nothing ever takes it; running out of deals only makes piles bigger. It only buys things in the shop.
- **Why it piles up:** the shop opens once a chapter, holds 6 offers, and you can carry 5 items and 3 charms. After that there is nothing to buy, while Gold trays, spare deals and (once every tray is open) $8 a boss keep paying.
- **Elevator / hallway:** they are called Column only and Row only today.
- **Mirror into Sticky:** right, a mirrored coin doesn't get stuck. Only a move into the tray sets it. Kept as is.

## Open: needs a decision
- **Special trays need a visual cue, and the name on the side is hard to read.** One fix could do both: a picture instead of the word. Mock-ups: [../sketches/tray-cues.html](../sketches/tray-cues.html) (side picture, corner badge, floor picture, flag). Matt picked the corner badge; **built in dev (Dec 22)**.
- **Money, items and the shop are one problem.** Idea: the shop moves between chapters (like Balatro) with fewer, stronger offers, and money also buys something you always want, such as an extra deal in a boss fight at a rising price. That is also the "money as a buffer" idea. **Built in dev (Dec 22)**: shop after every boss with 4 offers, items and special coins in twos; an extra deal in a boss fight costs $4, then $8, $16…
- **After a boss:** should special trays reset too? Today they stay, and so do items, charms and cash.
- **Difficulty:** play the new version first; the obstacle change moved it.
- **Sticky is easy to work around** early on. It now lasts the whole level, which may be enough.

## Ideas, not started
- Bosses that act between deals: Stone giant (smashes coins), Fire (burning coins spread when moved, and are destroyed if not merged; **built in dev**, in Bosses mode and the endless chapters), Ice, one that pushes coins around.
- Boss fights as damage: certain numbers hurt the boss, instead of only making high coins.
- A whole board that is Row only or Column only, no diagonal moves (a puzzle, or a boss).
- Recipes: merge a run (4-5-6) instead of a set, primes only.
- A board that moves, or a map to travel.
- Harder traps that don't last as long.
- Mobile performance feels a little slow (not urgent, not measured yet). First suspect: every tap redraws the whole board.
