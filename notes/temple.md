# Temple: puzzle rooms (Matt, Dec 24 2026; first five rooms built)

Matt: the game is still close to a mindless clicker with bells and whistles. Designed puzzles, movement restrictions and some randomness on top could be the sweet spot. Treasure-hunter theme: ruins, traps, crystals, gold. A new mode first, maybe the direction of the whole game.

## A room
- A key lies buried in a pile. Get it to the door tray and the next room opens. Rooms sit on a map.
- Steps depend on each other: A opens B, B opens C, C lets you finish what you saw at the start.
- Already in the game: the key coin, an exit, "coins can't cross piles" and a solver (Puzzle mode, "Get out"); placing coins and trays by hand (level builder).

## Parts
| Part | Rule | Notes |
|---|---|---|
| **Plate and door** | The door is open while its plate holds N coins or more. Take them and it shuts. | The number is on the plate. Parking coins costs room. |
| **Scales** (Matt's idea) | Two linked trays. The one with more coins sinks and is closed. Level = both open. | Count coins, not values: no sums. Sinking already means closed. To open the heavy side, add to the light one. |
| **Idol** | Scales with the key's pile on one side. | The Indiana Jones swap. |
| **Pit** | The first pile moved in falls and is gone; then it's a normal tray. | Always visible (cracked floor). A one-time bin. |
| **Tripwire and boulder** | Crossing the wire drops a boulder on the tray with the shadow. | Needs "coins can't cross piles". A boulder on a plate could hold it down. |

Rules for all: traps are visible before you touch them, and undo is free.

## Randomness on top
1. Shuffled rooms: random coins in a designed layout, kept only if the solver can finish it. Puzzle mode does this already.
2. Cave-ins: a few deals you call yourself, for coins you need, at the price of rubble on your piles.
3. Later: a run through random rooms, with items and charms.

## Quick test (throwaway solver, not in the repo)
Six trays, six matching coins merge, key at the bottom of a pile of six, no deals, 250 random rooms per setup. "Random tapping" = random legal moves, up to three times the fewest needed, in rooms that can be solved.

| Setup | Solvable | Fewest moves (middle) | Random tapping wins |
|---|---|---|---|
| Nothing linked | 87% | 7 | 43% |
| Plate and door (4 coins) | 90% | 8 | 32% |
| Scales on two side trays | 63% | 6 | 28% |
| Two plates: one for the key's tray, one for the door | 77% | 7 | 19% |
| Idol, one coin of slack | 69% | 7 | 15% |
| Idol, exact | 34% | 8 | 10% |
| Pit (one pile fewer, so not a fair comparison) | 100% | 5 | 43% |

Links don't make rooms longer, they make careless moves lose. In looser rooms every setup took 3–4 moves: tight room matters as much as the parts. It says nothing about fun.

## Built: five rooms (dev, Menu → Modes → Temple)
The layouts were designed, the coins found with the solver (`tools/sim/temple.js`). Six matching coins merge, no deals, no move limit, unlimited undo.

| Room | Fewest moves | Random tapping wins |
|---|---|---|
| 1 The key | 5 | 31% |
| 2 The plate | 7 | 7% |
| 3 Two plates | 8 | 0.3% |
| 4 The scales | 10 | 0.4% |
| 5 All together | 13 | 0% of 3,000 tries |

**The test:** does Matt want a sixth room? Also: is it clear what opens what, and do the scales make sense without reading?

**Next if it's fun:** a map between rooms, pits, the tripwire and boulder, shuffled rooms, cave-ins.

## Diagonal altars (Dec 24 2026, Matt's idea from the floor tiles; sketch only)
**Status: a concept, not a decision (Matt, Dec 25 2026: "I don't hate it").** That covers the shifted layout, the diagonal trays and the floor grid on the minimalist table. The game keeps its square layout, Row only / Column only and a plain table until he says otherwise. If diagonals are ever built, the sign is the plaque.

`sketches/temple.html` (the square layout from before is `sketches/temple-square.html`).
- The middle column sits half a row lower and rows are 142 apart, not 126. One column over and half a row down is then exactly the way trays and tiles run (30°), so trays line up end to end. The tray stands in the middle of a tile, one tile between it and the next.
- Lines (trays counted from 0, row by row): 0-1-5, 3-4-8, 6-7; tray 2 is alone, so it can never have the rule. A diagonal tray's gems move only along its line, in or out. It would replace Row only (rows zigzag here); Column only still works.
- Sign: a black plaque with a two-way arrow on the long side, which stays up when the tray sinks. The line's tiles light up only while you hold gems from a diagonal tray.
- Cost: the board is 95 units taller (705 → 800 on a 390-wide page).

### The other diagonal (Dec 25 2026, sketch only)
Matt: the rule makes more sense in this layout; stick with the illustrated style for now. The pixel version is kept in `sketches/temple-pixel.html` (one diagonal only); `temple.html` is illustrated only.
- The layout lines trays up both ways. Up to the right: 3-1-2, 6-4-5, 7-8; tray 0 is alone there, tray 2 on the way down.
- **Matt picked the plaque (Dec 25 2026)**; the floor arrows are out of the sketch. What was compared: **Plaque** = the arrow sits on the side that runs along its line, the long side for down, the short end for up, so the two arrows are mirror images. **Floor arrows** = one arrow in the tile on each side of the tray that leads somewhere.
- A tray of one kind and a tray of the other never trade unless they share both lines, which no two trays do.
- Busier board (button in the sketch, on by default): five diagonal trays, two down (1, 8) and three up (2, 4, 6). Floor arrows get worse with number: 2's arrow points at 1 and 8's at 4, which are closed to them (opposite kinds), and it's hard to tell whose arrow is whose. Plaques stay readable. Trays 2 and 8 can each trade with only one tray (3).
- Same board in the game's minimalist look (Matt asked, Dec 25 2026): in `temple.html`, side by side from 700 px wide, one at a time on a phone (Minimalist button; Dark button for the dark table). Both show one shared game. Its drawing code is a copy of the game's from that day. Fire = burning coins, spikes = Narrow, vines = Sticky, pit = locked tray. The table is plain; while you hold a diagonal pile, faint yellow tiles show its line (Matt asked, Dec 25 2026) and go when you let go. Grid button (on by default, Dec 25 2026): the temple's floor as thin lines on the table, always there; a lit tile then fills its square.
