# Tray legibility (Dec 22 2026)

Matt: with more going on, it's hard to see what each tray does (chapter 14, a tray that was both Column only and Gold). Nothing here is built yet. Mock-ups: `sketches/legibility.html` (the game's own drawing code, run through other projections).

## Found
- **Bug:** the black strap for Row only / Column only never shows at rest. In `curseArt()`, `(up<n?n-up:0)*T` gives a zero-length strap when `up` is 0; it should be `(up&&up<n?n-up:0)*T`. The floor arrows also go at 8+ coins, so a full pile has only its printed name.
- **Overlap is normal:** from chapter 6, six of nine trays are special. 77 of 78 obstacle + special pairs came up in the test. Narrow cancels Gold, Forge, Echo and Spring; the Dispenser cancels all six.
- **The angle:** trays run diagonally, rows and columns don't, so row and column marks have no drawn edge to follow.

## Options
- **One sign:** black sign = obstacle, colour = bonus, always in the same place. Short links join a Column only tray to its neighbours and light up when you pick it up (not the full road, which was dropped).
- **One rule per tray.** "Covered": an obstacle or ice switches the bonus off while it's there, and level obstacles pick plain trays first. "Immune": obstacles skip special trays. An outright ban can't work: the Checkerboard uses nine trays, the Twins six.
- **Views:** same angle, slanted front, straight on. Open problem in the last two: a sunken tray hides its label.

Careful bot, first-try clear (average tries), 36 games a cell, so gaps under about 25 points may be luck:

| Rule | Vise (5) | Rot (10) | Checkerboard (12) |
|---|---|---|---|
| Today | 69% (1.4) | 14% (4.4) | 19% (3.8) |
| Covered | 67% (1.8) | 28% (4.3) | 28% (3.6) |
| Immune | 97% (1.1) | 11% (5.3) | 78% (1.2) |

Suggested: fix the strap, use Covered, try the slanted front in dev beside the old angle.

## Second round: illustrated trays (Dec 22 2026)
Matt wants to keep the isometric view and prefers illustration over badges. Favourites today: Gate, Dispenser, Decay, Ice (Mirror is the direction). Weak: the black Odd / Even / Low signs, Sticky's black, the Row / Column arrows. Mock-ups: `sketches/illustrated-trays.html`. Not built.
- **Why it can work:** straight up the screen is real height in this view, so Column only = an elevator shaft; Row only = a cable car on a level cable. Today's arrows do lie on the floor, but they point corner to corner across the tray.
- **Base** 22 units tall instead of 11 fits between the rows as they are. The die and shaft need about 40 units above the top row.
- Odd / Even = a die (a cube shows three faces: 1 3 5 or 2 4 6). Low = a height bar (implies big coins can't enter; they can). One-way = spikes leaning in, or a padlock. Sticky = honey.
- Bonuses are the tray itself: gold bar, safe, furnace, rings on the table, bar magnet, coils. A glow on the table comes on near a merge.
- Round coins: harder to count, less room for the number, no flat top for obstacles.
- Bundles still exist (`bund`), off in every mode but Sandbox.

## Third round: one tray at a time (Dec 22 2026)
Mock-ups: `sketches/tray-critique.html`. Not built. Matt: "the tray is the thing" is the direction; Forge is the model.
- **Settled:** no elevator shaft (too much, and not every tray in the column is Column only). Coins keep today's shape. Gold bar yes, `$` centred. Height bar yes for Low.
- **Column / Row:** arrows on both faces of the base. Pick: black buttons; row = left arrow on the long face, right arrow on the front. Optional guide while holding: dashed lines rising from the tray's own corners through the column.
- **Odd / Even:** same height bar with 1 3 5 / 2 4 6, blue beam for Even. The die is out: it reads as randomness.
- **One-way becomes Super sticky** (proposed): same rule as today, drawn as dark goo. Sticky lets go on a deal or a merge there; One-way never does. Both go through `noSource()`.
- **Safe:** umbrella (deals fall from above). Needs a new name if picked. **Echo:** a speaker, plus a flat arrow on the table to its target. **Magnet:** horseshoe.
- **Open:** a sunken tray hides its base, so its rule goes too. Try sinking it halfway.
- **Parked idea (Matt):** a die tray: merge here and the new coins get a random number. See also mechanics.md, "Merges become a random value".

## Fourth round: calmer (Dec 22 2026)
Mock-ups: `sketches/tray-calmer.html`. Not built. Matt on round 3: "way too busy".
- **Out:** umbrella, speaker, arrows between trays, brown goo ("looks like poop"), `$` on the gold bar's front, wrapped band and guides.
- **Magnet:** round back, a line along the bottom of the right cap's inside, nothing across the opening. **Gold:** rounded corners, even slant, `$` lower on the long side.
- **Column / Row:** one symbol on both faces; Row is the same one turned 90°.
- **Odd / Even / Low:** numbers on the height bar stay (Matt is still a little unsure).
- **Sticky levels:** same honey, a little = Sticky, a full coat = today's One-way. No rule change needed.
- **Echo:** rings only. **Spring:** no arrow, on purpose, it's partly a trap. Idea (Matt): Echo's direction could be random.
- **Safe:** nearly blank vault tray that acts when you deal. Pick: a lid closes over the pile, then opens. Also tried: shakes its head; STAY printed on the side.
- **Trays you can't use sink halfway** instead of fully, so their look survives.
- **Proposed, needs a rule decision:** cap marked trays at about 4 a board. From chapter 6 on, 6 of 9 trays are special before obstacles.

### Tweaks after round 4 (same page, `sketches/tray-calmer.html`)
- **Safe:** shakes its head on a deal, wheel on the front. The lid and STAY are out.
- **Sticky:** one version only, the full honey coat. Proposed rule: coins moved in stay until a merge there (today a deal frees them too). One-way would go; the Turnstile boss is built from it and needs a new layout. Matt also floated never letting go, which is today's One-way.
- **Height bar:** plate centred on the beam, a little narrower so the beam shows both sides.
- **Magnet:** the gap runs further back, so the band is one thickness all round.
- **Coins overlapping the tray:** real on Gold (its top was smaller than the other trays). Gold's top is now full size, and all coins are drawn at 95% so every tray shows a rim.

### Sticky: coins sink in (`sketches/sticky.html`)
Matt: the honey climbing the coins looks blobby; maybe they sink in. Stuck coins now sit 11 units lower and the honey cuts straight across them, no blobs.
- Pick: B, today's dripping tray plus a darker dip round the coins. C (honey inside a plain tray, no drips) is calmer but shows almost no honey when full.
- Motion: coins land on top, then sink slowly. A tug lifts them a little, showing a honey-coated band, and they settle back. A merge pops the new coins up on top, free.

## Built into dev (Dec 22 2026)
The set above is in `dev/index.html`; CLAUDE.md, "The tray is the sign", says how. Changed while building:
- **Deals skip a tray while its coins are stuck.** Otherwise a deal lands other numbers on top and the pile can never merge or move again.
- The Turnstile is a Sticky row that moves down with every deal. Chapter 11 has no new obstacle of its own now.
- Bank keeps the old badge: it never got a design.
- Still open: a cap on marked trays (about 4), Echo in a random direction.
