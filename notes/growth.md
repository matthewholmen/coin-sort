# Growth (Dec 21 2026 sketches)

Matt's idea: see the game as growth. Level up plots in a town with buildings that work on their own, or grow parts of one organism; recipes that combine into new things (Alchemy, Stacklands, but a cozy puzzler: no waves, no fiddling). Keep some balance (roads to reach buildings, stems to hold leaves), and maybe what gets dealt depends on what's on the board. Three reference pictures: a flat stylised green town, a tree of packed shapes on black, an isometric clearing in a forest.

Playable sketch: [../sketches/growth.html](../sketches/growth.html). Separate from the game; nothing here is in `index.html`. The rules sit at the top of its script, apart from the drawing.

**Status (Matt, Dec 21 2026): Small town is the favourite. Parked for somewhere down the line, and it may be a whole separate game rather than part of Coin Sort.** Don't build it into `index.html` unless he brings it up.

| Sketch | Core rule | The balance |
|---|---|---|
| **One tree** | Grooves are boughs; 3 alike fuse into a bigger leaf; 3 stems thicken the trunk and open a bough; buds show what grows where | The tree leans to its heavy side and drops leaves past a limit (4 + 2 per ring) |
| **Small town** | Grooves are plots, coins are floors; 4 alike become a building that stays | Each building sends a floor of its own kind every morning. Two different neighbours join into a landmark and free both plots |
| **The clearing** | Place one piece a turn; 3 alike touching become the next building | Buildings must touch a path; paths use up ground; the forest grows back every second turn |
| **Pocket alchemy** | Pieces slide until stopped; pairs in the recipe book combine | Fixed boards with a fewest-moves count, so nothing is random |

## What the bots showed (small runs, simple bots; rough)
- One tree: a bot that minds the lean dropped 0 leaves in 50 turns against 28 for one that ignores it (2 buds a turn), 21 against 32 with 3 buds (the sketch uses 3). With a bud on every bough the lean barely mattered.
- Small town: the bot filled the skyline in 7 of 40 games; the usual game reached 5 of 6 landmarks. Losing as soon as one floor didn't fit ended games around day 10, so now floors that don't fit just leave.
- The clearing: when paths were dealt like any piece, games ended after about 13 turns because you got boxed in. Letting the player choose path or building each turn fixed it. A one-move-ahead bot reached the tower in 5 of 40 games, random play in none.
- Alchemy: fewest moves 5, 6, 8, 8, from a full search.

## Takes (Claude's)
- **Small town first.** It keeps the sort-and-merge loop, and "what you finish decides what you're dealt" is the strongest new rule here. It could be tried in Coin Sort itself.
- The tree has the best single picture: the gauge is the drawing, so there's no number to read.
- The clearing is very close to Triple Town; the forest and paths would have to carry it.
- Alchemy fits Puzzle mode's shape (made boards, checked by a solver).

## Small town: to think about when it comes back
- **Separate game or a Coin Sort mode?** Undecided. The one rule that could cross over on its own: what you finish decides what you're dealt.
- Moves are free, so tidying may still beat planning (the same finding as in Coin Sort's sim). Where you finish a building is the main choice that lasts.
- Roads are only scenery in the sketch. Matt's idea that buildings need roads to reach them isn't tried there.
- After the skyline is full: bigger recipes (landmark + landmark), new building kinds, or a new town?
