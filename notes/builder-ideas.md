# Level builder: bucket of rule ideas

Matt's ideas from Dec 22 2026, plus what they led to. Built ones are in the builder (`/dev/?build`).

## Built
| Idea | In the builder |
|---|---|
| Timer | Rules → Time. Starts with the first tap; each merge can give seconds back. Undo doesn't return time |
| Timer, second kind | Dealer → Deals by itself: a new deal every so many seconds, ready or not |
| (added) Warning before a timed deal | Always on with Deals by itself: the board thumps on 3, 2, 1. It says when, never where (showing the coins early gave too much away) |
| (added) Beat the clock | Six timed levels in the levels list |
| No diagonals / no orthogonals | Rules → Directions: any, rows and columns, diagonals, L-shape (a chess knight) |
| No jumps | Rules → Crossing other piles: coins need empty trays all the way |
| (added) Reach | Rules → How far: next door only, up to 7 trays |
| Move limit | Rules → Moves (was already there) |
| Most coins in one move | Rules → Most coins in one move. Tied coins need at least 3 |
| Vending machine controls | Tap its tray: breaks or never, coins on show, coins in it (or endless), the number it hands out |

Things to know when designing:
- **Diagonals only** splits the board like a checkerboard: coins on one colour can never reach the other. Two puzzles sharing one deal.
- **No crossing + next door only** turns empty trays into roads, like the Get out puzzles.
- **A vending machine that never breaks** is a telegraphed deal you take when you want, paid for with a tray you can't merge on. With a set number of coins it becomes a puzzle piece: exactly 12 twos, use them well.

## Basic trays (Dec 24 2026)
Matt: trays that change one plain thing about what's dealt, what goes in, what comes out, or what happens when full. An empty tray is the most valuable thing on the board (that's what Safe is really used for), so rules that touch emptiness come first.

**Built:** Fill up, Stays covered, Underneath, Bottom first. Level: "Four new trays" (3 × 3, numbers 1–6, 10 deals). Bots win it 62% planning 2 ahead and 90% planning 5 ahead (60 runs, at 9 deals), about the same as a plain board: the trays change how you play, not how hard it is.

**Not built:**
- Dealt: Stays clear (skipped while empty) · One number (each deal here is all one number) · Lightning rod (takes the coins meant for the trays next door).
- In: Out only (dealt to, but you can't add) · No fresh starts (you can't start a pile in it) · Stairs (also takes coins one lower than its top) · Three or more (no small groups).
- Out: Whole pile (all or nothing) · Last one stays (can't be emptied except by a merge).
- Full: Skip a step (ten 3s make one 5) · Long tray (two joined, holds 20) · Split tray (two that hold 5).
- Two layers: a tray's rule is for good; a condition (ice, fire) sits on top for a while. Basic trays could combine, like Fill up + Out only.

## Next: wired trays (not built)
Two or more trays joined by a wire on the table. Electricity gives two opposite rules:
- **In series** (an obstacle): one loop, like old holiday lights. No tray on the wire merges until every tray on it is full. Then they all merge at once. You have to hold several finished piles, which costs room.
- **In parallel** (a help): each tray has its own path. A merge on one sets off the others too, even if they're only part full (say 5 matching coins or more). You want to line them all up, then fire once.

Open questions: how full a parallel tray must be; whether a series wire can be broken by merges like other obstacles. Suggested look: a wire along the table edge between trays, with a lamp on each that lights when its tray is ready.

## Not built, smaller
- A budget of coins moved in the whole level, instead of moves.
- One-way boards: coins only travel right, or only down.
- Rest: a tray you just used can't be used on the next move.
- No undo, as a level setting.
