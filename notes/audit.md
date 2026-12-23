# Core audit: test plan and rubric (Dec 22 2026)

Goal: a game that's coherent before anything is added. Scores and session notes go in [audit-sheet.md](audit-sheet.md).

## Who does what
| | Job |
|---|---|
| Matt | Play. Say what happened, in a few lines, in chat. Make the final calls |
| Claude | Pick the session's question and setup, file the notes, score with Matt, check claims against the code, propose at most 2 changes |
| Sim | Balance numbers. Matt never has to judge "8 deals or 9" by feel |

## Layers
A layer must pass before the next one is judged. A failing layer is fixed first, because everything above sits on it.

| Layer | Question |
|---|---|
| 0 Core | Is sorting, merging and dealing good with nothing added? |
| 1 Pressure | Do obstacles and bosses make me think differently? |
| 2 Climb | Does it stay good as numbers rise and the run gets long? |
| 3 Tools | Do trays, items, money and the shop give real choices? |
| 4 Builds | Archetypes. Not judged until 0 to 3 pass |

## Rubric
Score each thing you actually met: 0, 1 or 2.

| Score | 0 | 1 | 2 |
|---|---|---|---|
| **Clear** | Didn't know what happened | Got it after a while | Read it off the board |
| **Choice** | Played the same as without it | Changed a move now and then | Made me plan |
| **Feel** | Annoying or flat | Fine | Wanted more of it |
| **Fit** | Feels bolted on | Belongs, but overlaps something | Couldn't lose it |

**Verdict**
- **Keep:** 6 to 8 with no zero.
- **Fix:** Clear is 0 or 1 but Choice is 2; or one zero in an otherwise good row.
- **Bench:** Choice is 0, or total 3 or less. Out of the campaign, kept in dev.
- **Unsure:** met it fewer than twice. Not judged yet.

"Too hard" and "too easy" aren't scores. Write them down; the sim handles them.

## A session
1. Claude gives one question and one setup.
2. Play, capped at 20 minutes. Don't take notes while playing.
3. Answer three things, roughly, typos welcome:
   - When did you stop and think?
   - When were you bored, confused or annoyed?
   - What did you want to do that you couldn't?
4. Claude fills the sheet and reads back the scores. Correct any that are wrong.
5. At most 2 changes before the next session.

## Rules
- **Frozen build.** Note the commit at the top of each session. No new features while the audit runs; bugs and clarity fixes only.
- **One question at a time.** Ideas that come up go in a parking list, not into the game.
- **Bad luck counts once.** A verdict needs two sessions agreeing, except for Clear.
- **You can't score Clear for a newcomer.** At the end of layers 0 and 1, watch one new person play the live link and say nothing. Where they stall beats our scores.

## Sessions
Setups use dev: Menu → Jump to a chapter (chapter, level, cash, five items).

| # | Layer | Setup | Question |
|---|---|---|---|
| 1 | 0 | Start over, play chapters 1 and 2 | With almost nothing added, where is the decision? |
| 2 | 0 | Chapter 2 again, twice: once careless, once careful | Did being careful matter? |
| 3 | 1 | Jump to chapters 3, 4, 5 at level 3, play through the boss | Does each obstacle ask for a different move? |
| 4 | 1 | Jump to the boss of chapters 6 to 10 | Which bosses are puzzles and which are chores? |
| 5 | 2 | Jump to chapter 8, play two chapters | Are the numbers and colors still easy to read? Same game, or a slog? |
| 6 | 3 | Jump to level 1 of chapter 4 with cash, shop, play a chapter | Did money ever make you hesitate? |
| 7 | 3 | Same at chapter 7 with five items | Which items and trays did you never use? |
| 8 | All | Full run from the start, over several sittings | Is it one game? What would you cut? |

Gate after session 2: if you can't name a real decision in the core, stop and work on that (move budget, fewer free moves, a preview of the next deal). Test one at a time on chapter 2.

Gate after session 7: cut or bench, then ship, then build the first archetype slice ([archetypes.md](archetypes.md)).
