# Archetypes: Domino, Foundry, Banker (sketch, Dec 22 2026)

Nothing here is built. Don't build any of it until the core has passed the audit ([audit.md](audit.md)). Numbers are first guesses.

Assumes the Dec 22 work in progress: the shop opens between chapters, and cash buys extra deals in a boss fight ($4, doubling).

## Rules all three share
1. **Scaling pays in goal coins, room or deals**, never XP, and not cash alone. Only merges of the top dealt number (or higher) fill the goal.
2. **Growth lives on trays and charms.** The board is swept after every boss.
3. **The count is printed** ("7 of 10"). A scaler you can't see doesn't exist.
4. **Each archetype has one decision it keeps asking**, and something that fights it.
5. **Tray levels:** still one of each special tray. Winning or buying a kind you already have raises its level (I → III). Level shows as dots on the tray's side.
6. **After-boss pick:** choose 1 of 3, free, before the shop opens: a tray level, a charm, or a special coin. At least two different archetypes among the three.
7. **Charm slots stay at 3**, so a full build is exactly one archetype, and mixing costs something.

Goals are small (often 2 to 6 coins) and a merge makes 2, so +1 coin is +50%. Goals will need to rise once scaling exists; the sim tunes that, not the playtest.

## Domino: one move, many merges
**Keeps asking:** do I fire now, or set up one more link?

| Tray | I (today) | II | III |
|---|---|---|---|
| Echo | 1 free coin at the arrow | 2 coins | 2 coins, and they can go to two neighbours |
| Spring | New coins jump to the arrow | +1 coin if they land on a match | +1 coin wherever they land |

| Charm | Rule | Counter |
|---|---|---|
| Momentum | The 2nd merge from one move makes +1 coin, the 3rd +2, and so on | Longest chain |
| Ricochet | Every 5 chain merges, one plain tray counts as an Echo until it merges | "3 of 5" |
| Domino's Echo (today's Echo charm) | Merges on a Gold tray also echo | |
| Ready hand | A tray that reaches 9 matching coins from an echo pulls the 10th from a neighbour | |

**Fought by:** Column only, Row only, Narrow (they cut the arrows).
**Risk:** chains that happen by luck feel like nothing. The arrows must make the whole chain readable before the move.

## Foundry: one tray that makes more and more
**Keeps asking:** which number gets my Forge next, and can I keep it fed?

| Tray | I (today) | II | III |
|---|---|---|---|
| Forge | A merge makes 3 | 4 | 5 |
| Magnet | Deals drop only its top number | Also drops one extra coin of it | Also pulls one matching top coin from a neighbour per deal |

| Charm | Rule | Counter |
|---|---|---|
| Anvil | Every 10th merge on your Forge permanently adds 1 coin to what it makes (max +3) | "7 of 10" |
| Heavy pockets (exists) | Twin coins make 4 | |
| Pattern | Merge the same number on the Forge twice running: the second makes +2 | Last number forged |
| Tongs | Once per deal, move coins into or out of the Forge ignoring obstacles | |

**Coins:** Twin (exists); later a Mold coin (its merge repeats your last Forge output).
**Fought by:** a full board (5 new coins need room), Vise/Narrow corners, the Rot.
**Risk:** dumping 5 coins could be a burden. That's good tension if the player can see it coming.

## Banker: hold money or spend it
**Keeps asking:** buy the deal or the item now, or keep the pile working?

| Tray | I | II | III |
|---|---|---|---|
| Gold | $2 a merge | $3 | $4, and pays on the trays beside it too ($1) |
| Bank (dev only today) | Each merge here pays $1 more than the last | Starts at $3 | Its count no longer resets between chapters |

| Charm | Rule | Counter |
|---|---|---|
| Reserve | Goal merges make +1 coin for every $30 you hold (max +2) | Current bonus |
| Line of credit | Extra boss deals cost $2 more each time instead of doubling | Next price |
| Piggy bank (exists) | $1 per $5 held at level end, max $5 | |
| Buyout | Pay $10 to break an obstacle, price rising each time | Next price |

**Coins:** Lucky (exists).
**Fought by:** the Miser (small piles, few merges); a boss that costs money (not designed).
**Risk:** hoarding is passive. Reserve must be worth giving up when a boss gets tight, which is why extra deals matter.
Chain (today's charm) pays cash, so it belongs here; rename it so "chain" means Domino.

## What's cheap and what isn't
- **Cheap:** tray levels for Echo and Forge (`echoes()` is already a count), Momentum, Reserve, Line of credit.
- **Medium:** the after-boss pick screen, counters on charms, level dots.
- **Hard:** Ricochet, Tongs, Magnet III, and sim bots that shop (needed before any tuning).

## First slice, when the time comes
One scaler per archetype (Momentum, Anvil, Reserve) plus the after-boss pick. If none of the three changes how you play, more of them won't either.
