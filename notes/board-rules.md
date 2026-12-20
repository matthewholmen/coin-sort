# Board rules: hazards, routing, tiers

Frozen grooves say "you can't use this one". Matt's ideas flip that into rules about *how* you move, which force planning a couple of moves ahead.

## Groove hazards
| Name | Rule | Why it's interesting |
|---|---|---|
| **Gate** | While a Gate groove has coins, your next pour must go to (or come from) it | "You have to move to this one first." Forces a plan |
| **One-way** | Coins can be poured *into* it but not out (or out, not in) | Makes it a dump or a source, not both |
| **Wall** | No pours between this row and the one above/below | The board stops being one flat field |
| **Sticky** | Coins poured here can't leave until the next deal | Commit carefully |
| **Shrinking** | Holds 2 fewer coins each level until it thaws | Slow pressure |
| **Magnetized-on-use** | The groove you pour from becomes Magnet until the next deal | See The Magnet in [dealers.md](dealers.md) |
| **Decay** | Coins sitting here drop one value every N deals | Counterweight to stalling |
| **Narrow** (built Dec 19) | Holds 6 coins, not 10, so it can't merge | A parking spot with a lid |
| **Lane** (built Dec 19) | Only takes coins from its own column; a merge breaks it | The Wall turned sideways |
| **Mirror** (built Dec 19) | A pour into it drops a copy coin on the far groove of its row; a merge breaks it | Every pour has a side effect to plan for |

Best introduced as boss rules first (one level, then gone), and later as permanent groove types if they're fun.

Built so far (Dec 19 2026): Gate, One-way, Wall, Sticky, Shrinking (Shrink), Decay, Lodestone, Narrow, Lane, Mirror. One-way, Lane and Mirror break when you merge in their groove.

## Paths
Matt: "There's something about the motion of them moving in a certain direction." A route like X → D → W.
- **Route goal**: pour a run X → D → W in that order (three moves). Cheap; see [goals.md](goals.md).
- **Conveyor groove**: at each deal, its top coin moves to the next groove along an arrow. You can use it as a delivery line, or it clogs you.
- **Delivery**: a marked groove wants a coin of value V; bring it there via whatever route you can.

Caution (Matt's too): "you might get lost in the sauce". Paths need to be readable at a glance: an arrow on the floor of the groove, the keys in the legend.

## Tiers (rows as layers)
Read the board as three tiers: bottom = workshop, middle, top = vault.
- Each row caps at a value (e.g. bottom row can't hold coins above 6). A merge that would go past the cap stays put until you move the result up.
- Or the reverse: top-row merges pay more, but the top row only accepts coins from the middle row.

This changes the core loop the most: it gives the board a direction (up), which fits "the motion of moving in a certain direction". Risky: it may make the keyboard mapping and the isometric look harder to read. Sim it before building.

## Downgrade blocks
Matt: "blocks that downgrade". That's the Rot dealer / Decay groove / rotten coin, a timer on a coin rather than a groove. A rotten coin shows a crack that grows each deal. Merging it (or moving it onto a Gold groove?) stops the rot.
