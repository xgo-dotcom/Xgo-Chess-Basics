# ♟️ Xgo Chess Basics — v1000.0

A beginner chess learning aid: board setup, how every piece moves on a
tap-to-explore interactive board with real legal-move highlighting, check /
checkmate / stalemate, the three special moves (castling, en passant,
promotion), opening principles, notation basics with a square finder, 4
tactics puzzles (mate in 1 and a knight fork) with answer checking, an
8-question quiz and a practice log — phone-first, dark terminal style, left
scrolling spacey 3D nebula icon rail, big transparent 3D watermark icon
behind the title, smaller clearer 15.5px font, and a labelled SVG
"How it works — picture guide" in 4 steps.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline · Every button works

## Features

- **Guide** — 4-step picture guide, generated realistic chess picture,
  board setup ("white on right", queen on her colour), a tappable starting
  position, and a gentle first-week plan.
- **Moves** — pick king, queen, rook, bishop, knight or pawn and see every
  legal move highlighted on the board (green dots, red capture rings),
  worked out by real move rules: blocking, captures, pawn double-step,
  pawn captures and promotion scenarios included.
- **Rules** — check, checkmate and stalemate with diagram boards, plus
  castling (O-O), en passant and promotion explained with before/after
  board diagrams.
- **Openings & notation** — centre, development and castling principles;
  algebraic notation table (K Q R B N, x, +, #, O-O, =Q) and a tappable
  square finder.
- **Puzzles** — 4 tactics puzzles (back-rank mate, queen-and-king mate,
  knight fork, smothered mate): tap a white piece, tap its destination,
  with hints, kind wrong-try feedback and a solved counter. Solutions are
  verified by the app's own move logic in the tests.
- **Quiz** — 8 questions with instant feedback and score.
- **Practice log** — sessions in localStorage with totals, minutes this
  week, delete, clear, copy and JSON export.
- **Realistic icon** — `icon.webp` (256×256) embedded in `index.html` as
  a base64 data URI for the watermark, favicon and apple-touch-icon, so
  the single-file preview shows it. **AI-generated illustration — not a
  photograph.** The guide picture is likewise an AI-generated illustration
  embedded as compressed WebP.

## Honest limits — read this

- **Learning aid only** — it teaches the rules and first ideas of chess.
  It is **not a full chess engine**: no computer opponent,
  **no online play**, no chat, and **no rating claim**. It cannot judge how strong
  you are or guarantee improvement; a club, coach or friendly opponent
  can do things an app cannot.
- **Kid-safe:** no chat, no accounts, no personal data collected.
- Notation examples are simplified (real notation sometimes adds a letter
  to tell two identical pieces apart), and piece values (1-3-3-5-9) are a
  beginner's rough guide.
- Privacy: practice log in localStorage only. No account, no tracking, no
  network calls.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` ·
`test.js` (9 files)

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

