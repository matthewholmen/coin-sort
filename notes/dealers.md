# Dealers

Matt: "Maybe the dealers are the variable instead of the player being the variable character." Agreed. The dealer is the only opponent in this game, so giving it personality gives the game a face. A dealer is one function (`dealValue()` + where piles land), so each one is easy to build and easy to sim.

Two uses:
- **Act dealer**: each act (6 levels) has a dealer with a mild version of its rule. Shown in the header with a name and one line.
- **Boss**: the same dealer with the rule turned up, for one level, with a target.

## Candidates
Each has a mild (act) version and a boss version.

| Dealer | Mild rule | Boss rule | Tests the player's… |
|---|---|---|---|
| **The Clerk** (default) | Today's dealer | — | — |
| **The Miser** | Small piles (1–3), but one more value live | Piles of 1, three extra values live | Juggling many values |
| **The Flood** | Big piles (4–7), one fewer value | Every pile is 6+, deals hit every groove | Making room |
| **The Spite** | Prefers grooves you just emptied | Always deals onto your emptiest grooves | Not relying on empty grooves |
| **The Magnet** | The groove you pour *from* gets magnetized until next deal (only gets its own top value) | Every groove you touch stays magnetized all level | Planning sources, not just targets |
| **The Rot** | Some dealt coins are rotten: drop one value every 3 deals until merged | All dealt coins rot | Speed, prioritizing |
| **The Frost** | Freezes one groove at level start | Each deal freezes a groove; each merge thaws one | Merging to stay alive |
| **The Trickster** | Some coins dealt face-down (number hidden until on top or peeked) | Half face-down | Memory, peek use |
| **The Thief** | Each deal steals the top coin from your tallest groove | Steals your top-value coin | Not hoarding |
| **The Rush** | — | Real-time: deals every N seconds whether you're ready or not. Keyboard players shine. | Speed (keyboard!) |
| **The Collector** | Wants a coin delivered: pour a coin of value V onto the marked groove for $ | Must deliver 3 to pass | Routing |

Matt's "magnetizing happens when you move" idea is **The Magnet**: it turns today's Magnet (which is almost too good) into a cost you plan around.

## Timed play
Real-time pressure would make the keyboard matter and change the feel completely. Risky on a phone and against the calm tone, so keep it to one boss (**The Rush**) at first. Softer timed variants if that's too much:
- A fuse on the board: each 20 s without a merge, one dealt coin drops in. Pause on any move.
- Timed goal: "Merge 3 times in 30 s" for a bonus. Optional, so it never punishes slow players.

## Which to sim first
Miser, Flood, Spite, Magnet, Rot, Frost. They're all pure dealer rules, so the bots can play them without new logic. Trickster needs a bot that handles hidden info; Rush can't be simmed meaningfully.

The keepers are the ones where the careful bot beats the sloppy bot by more than today's ~1.5×. A dealer that kills both bots equally fast is just a harder dealer.
