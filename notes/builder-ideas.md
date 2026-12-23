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
