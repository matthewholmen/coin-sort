# Campaign plan (Dec 21 2026)

Goal: a finished-feeling base game Matt can text to someone who has never seen it. Status: **waiting for Matt's go-ahead**, nothing built yet.

## Decisions to confirm
Each has a default, so "go" is enough. The name is the one worth settling first, because it's in the link.

1. **Name: Tenfold** (ten coins fold into the next one up). Others: Ten Up, Small Change, Full Tray. Not checked against app stores or trademarks. It lives in one constant, so only the link is awkward to change later.
2. **Link.** The homepage is the campaign; `/dev/` is Matt's version. Renaming the GitHub repo gives `matthewholmen.github.io/tenfold/`, but the old link stops working and home-screen icons must be added again. So rename before sharing, not after.
3. **The board is swept clean after every boss.** Trays, items, charms and cash stay. Today a run dies slowly from clutter (the sim's bots reach a median of level 12). A clean board makes each chapter its own fair fight, and gives a natural place to retry from.
4. **Running out of room sends you back to the start of the chapter**, not to level 1.

## Two versions, one codebase
- `dev/` holds the working page and its own icon, manifest and offline file. All edits happen there.
- `tools/ship.sh` runs the checks, then copies `dev/` to the root. The live page changes only when that is run, so a half-finished experiment can't reach it.
- The page is identical in both places and picks its version from the address: `/dev/` and the Claude artifact get everything (modes, settings, undo, Bosses, Puzzle, Bag, Sandbox); the root gets the campaign only.
- Both share one site's storage, so the campaign saves under new names (`tenfold.*`). Matt's current dev saves stay as they are. The offline caches need separate names too.
- `tools/sim/load.js` reads `dev/index.html` from then on.
- An app already added to Matt's home screen opens the root, so it becomes the campaign; dev needs adding again, and iOS may start it with an empty save.

## Campaign shape
Chapters of 4 levels: **calm → shop → obstacle → boss**. Each chapter teaches one obstacle, and its boss is the exam on it.

| Act | Chapters (new thing → boss) |
|---|---|
| 1 | Basics → Miser · Sticky → Beekeeper · Ice → Frost · Row only → Mason · Narrow → Vise |
| 2 | Face-down coins → Trickster · Column only → Conductor · Gate → Tollkeeper · Mirror → Twins · Decay → Rot |
| 3 | One-way → Turnstile · Odd and Even → Checkerboard · Low and Dispenser → Weaver · everything → Jester |
| After | Endless: any boss at act 3 strength, obstacles piling up, best chapter kept |

- Obstacle levels: 1 obstacle in act 1, 2 in act 2, 3 in act 3, drawn from the ones already taught.
- The Frost starts with one tray already frozen (Matt couldn't tell what the boss was).
- Missing a boss's deal limit still only costs the reward.
- The order is a starting point. Mason, Conductor and Weaver are the hardest for the bots, so the sim decides whether they move.

### Levels are goals, not XP
Matt's idea: you beat a level by making the coin. Each level says "Make a 4", then "Make three 4s", then "Make a 5".
- A new top value every level would pile up values too fast, so most new values get two or three levels.
- **Gold pays cash** (Matt, Dec 21): each merge on a Gold tray pays $3 extra (starting number, to be balanced). It no longer doubles XP in the campaign. The Bank tray does nearly the same job, so it stays out of the campaign. The label changes from GOLD ×2 to GOLD +$3.
- XP stays behind the scenes for the score only. A setting (`lvl: make | xp`) keeps the old way in dev, so both can be played and simmed.

### First ten minutes
One new idea per level, each with a single line of text and no tutorial pop-ups. Controls stay hidden until they're needed.

| Level | What's new |
|---|---|
| 1 | Fixed board, 4 trays, no Deal button: `111113333`, `333322222`, `22211111`, one empty (front coin last). 1s become 2s, 2s become 3s, 3s become a 4. Checked: 6 moves at best, and no order of moves can get stuck |
| 2 | Deal |
| 3 | Gold tray, cash, first shop (one free item, so the item bar appears) |
| 4 | First boss |
| 5 on | One obstacle or helpful tray per chapter |

## Screen changes
- **Title screen**: name, one line ("Sort coins. Ten of a kind become something bigger."), a small moving tray of coins, Play or Continue. It doubles as the loading screen.
- **Header**: goal, chapter strip, cash, and one menu button (Guide, restart chapter, start over). "Best" and the three separate buttons go.
- **Items**: 5 square slots, one item each, no stacking, no sideways scrolling. A full bar blocks buying until you use or drop one. The Spare tray charm moves out of that row.
- **Undo**: dev only, along with its key. Steady hand's text mentions undo and needs rewriting; the Rewind item stays out of the campaign shop.
- **Row only / Column only** (Matt, Dec 21): remove the highlighted road and its arrows (`roadSVG()`). They read as if the whole line were locked. The trays you can't use already sink when you pick up coins, and that explains it. Keep the small strap on the tray itself.
- **Smaller shop pool**: about 8 items, 8 charms and 5 special coins, added a few per chapter. Dev keeps them all.
- **Blurred top edge**: the page's own code contains no blur, so this is probably iOS's effect under the status bar. Reproduce it on a real phone or the simulator first, then try more top space and the status-bar setting.
- **Icon and link preview**: redraw the home-screen icon with today's rounded coins and pale tray, and add a preview picture for when the link is texted (there is none now).

## Words
Plain and evergreen; the tables in the code already hold most of the text, so dev gets the same words.

| Now | New |
|---|---|
| Vows | Challenges (hidden until act 1 is cleared) |
| Curse | Obstacle |
| Groove | Tray |
| Enchanted / Enchant | Special tray / Upgrade a tray |
| Top run | Top coins |
| Overtime | Out of deals: each deal now drops extra coins |
| Compendium | Guide |
| Deck | Special coins |
| Lodestone, Siphon, Undertaker | Magnet trap, Gather, Scrap |

Unchanged: merge, deal, move, act, boss, shop, charm.

## Steps
One at a time, since nearly all of it is in one file. Each ends with a check and a commit; the live page is only shipped at 3 and 7.

1. **Split.** `dev/` folder, `ship.sh`, version switch, separate saves and offline caches, sim path. *Done when* the root shows only the campaign, dev plays as today, an old dev save still loads, and both open offline.
2. **Campaign rules.** `campaign` mode, level table, goals, obstacle order, boss order, clean board and retry after a boss, 5-item limit. *Done when* the sim plays all three acts and reports the win rate per chapter.
3. **First levels and title screen**, header, items, undo, roads removed. *Done when* a new player can get from the title through the first boss at 375 and 320 px wide with no console errors. **Ship: Matt plays it.**
4. **Words.** The table above, everywhere, then a search for leftovers. Hints stay within 2 lines at 320 px.
5. **Balance.** Aim for the careful bot to win act 1 chapters about 90% of the time, act 2 about 60%, act 3 about 30%. Compare make-a-coin with XP levels.
6. **Icon, link preview, blurred top edge.**
7. **Icon polish.** One table of every symbol in the game; fix mismatched stroke, size and fill, and anything drawn in the old look. **Ship: ready to text.**

## Who builds it
A Sonnet 5.5 subagent can take the steps one by one, using this file as its brief. The main session keeps the level table (2), the balance (5) and the review: read each diff, play it in the browser, then hand over the next step.

## Step 2 as built (Dec 21 2026) — where this disagrees with the plan above, this wins
- **Chapters** are 4 levels: calm, shop, obstacles, boss (chapter 1: fixed board, first deals, shop, boss). 14 chapters in `CHAPS` (act, boss, new obstacles, value range, coins to make per level, deal limit), then endless (`chap()`). Values dealt are the chapter's range, constant within it.
- **Levels are goals**, not XP: make N coins of the top dealt value + 1 (level 1: "Make a 4"). `S.mk` counts coins made by merges, extras included. XP only feeds the score. Bosses use the same goal with their deal limit; past it you lose the reward and play on.
- **Level 1**: 4 trays (2×2), a fixed board, no deals (`canDealNow`); `tools/sim/level1.js` proves no sequence of moves gets stuck. Level 2 opens two more trays and deals. A beaten boss gives a tray to place, else $8.
- **Clean board** after every boss: coins, ice, obstacles all swept; trays, special-tray kinds, items, charms, cash and score stay. `S.ck` = checkpoint at chapter start; a lost chapter restarts there with a new deal ("Try this chapter again").
- **Gold pays $3 a merge** (no XP bonus). Special trays by chapter: `CENCH`. Shop stock by chapter: `SHOPCH`. Items capped at 5, drop in the shop. New games start with $0 and no items; the first shop gives a free Smash.
- **Obstacles** on level 3: (act number) of them, new ones first, repeats from the ones already taught; leftovers cleared when the boss starts. Face-down is an obstacle too (about half the piles).
- Live plays only the campaign; a save from another mode starts fresh. Rewording, title screen, square item bar and roads still to do (steps 3+).

## Step 4 as built (Dec 21 2026)
Words done in `dev/index.html` (every table, toast, card, hint, aria-label and static HTML string); the vocabulary, the limits and how the campaign Guide works are in CLAUDE.md ("Words"). `node tools/words.js` lists the jargon left (only code keys and XP in the old modes). Not in the table above, also changed: Reroll → New offers, coin value → number, the shop title ("Shop · Ch. 8"), "Overtime" on the Deal button → "Out of deals". Challenges are not hidden until act 1 is cleared (the campaign has none yet; dev shows them as before).
