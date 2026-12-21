# Obstacle look (Dec 21 2026)

Restyling the coins, grooves and curses. The Refined look went into `index.html` on Dec 21 2026 (how it's built: CLAUDE.md, "Refined look"). Mock-ups:
- `sketches/curses.html`: six styles that change the layout too. https://claude.ai/artifact/TgpmYBm7g8gyti5CtFBZqz
- `sketches/obstacles.html`: the game's exact layout, the Refined look first, then Stark, Ink and Gloss, all 14 obstacles. https://claude.ai/artifact/Ap1x87zSJ9z4XUyFDpL2s2

## What Matt said
- Keep the isometric view, the layout and the stacking; the animations work well.
- "Obstacles" may be a better word than "curses".
- **Stark** is the favourite overall: high contrast, and you can count the coins.
- **Gloss** is friendly-looking, but lower contrast and it's not always clear how many coins there are.
- The **black trays** feel "not quite right", he can't say why yet.
- The **Row only / Column only arrows** feel clunky. Marks that lie in the plane of the board, like the One-way chevrons, make more sense.
- Liked: the One-way straps with chevrons, the Gate switching off once it's used, the production quality of the gummies, the starkness of the pattern tiles.

## Refined look (Matt: "I do really like where this is at")
Stark plus three changes (`softGroove()` and `sw()` in `sketches/obstacles.html`):
- Rounded corners, with the outlines and two flat tones kept. The line between two values is heavier than the line between matching coins.
- Every tray is pale. Black is only an obstacle's mark; a coloured tray is a bonus; red means it needs you now.
- Row only / Column only are a flat black strap across the top of the pile, exactly sideways or up and down on screen, repeated on the open floor. On the floor alone a full pile would hide them.

Second round, after Matt saw it:
- Narrow's dead coins are plain black; the cream strokes on them looked wrong.
- Row only / Column only mark the whole line. Tried: Road (a strip on the table), Belt (black strap running on through the gaps), Kerbs (two black lines). **Road** is in the game; the Belt looked like a pole and the Kerbs like more walls.
- Signs switch off instead of showing a red ✕.

## Names (Matt's brainstorm, Dec 21 2026; nothing renamed in the game)
Matt's test: a good name says what it does *and* has some flavour, with the rule text as the reminder. Sticky is the model.
- **Row only / Column only**: pretty dry. Matt's ideas: Corridor, Elevator, Conveyor belt. First lean: **Corridor** (row) and **Elevator** (column), a flavoured pair. A Conveyor belt sounds like the coins move by themselves, so it could be its own obstacle (Matt was thinking of Chip's Challenge).
- **Good as they are**: Sticky, One-way (a good hybrid), Dispenser (fits its theme). Gate: "USE FIRST" is a reminder, not the name, and that works.
- **Plain but fine**: Even only, Odd only, Shrink. Mirror is "okay".
- **Most abstract**: Lodestone, then Decay.

Rule idea: **Decay ticks on moves (or merges), not deals.** It would be more interactive, since what you do sets it off. Watch out: moves are free and unlimited today, so this would put a price on tidying up.
Rule idea, paused: Even / Odd / Low could refuse the wrong coins outright. For now the sign just switches off while you hold a coin that won't merge there; the red ✕ read as "you can't move here".
