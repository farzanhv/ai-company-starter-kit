# 02 — Design board first

Summary: the UI is designed on ONE shared design board before any screen is coded.
The Designer owns the board, the owner approves on it, the Developer builds from it.
The board link and every version live in `docs/Design.md`.

## 1. Why design first

- The owner sees and changes the screen in minutes, before code costs hours.
- Every state (empty, loading, error, offline) is decided once, not guessed in code.
- The Developer builds from a picture and a spec, so fewer review loops.

## 2. The one board

- Use one design board for the whole app. Default: a Claude Design canvas artifact
  (Artifact tool in Claude Code / claude.ai). Figma also works; the rules are the same.
- Never start a second board. Add new artboards to the same board; publish updates to
  the same link.
- `docs/Design.md` holds: the board link, the current version, and one line per change
  (date · what changed · card id).

## 3. Board layout

| Row / group | What goes there |
|---|---|
| 0 · Design system | Colors, type scale, spacing, radius, icons, buttons, inputs, cards, list rows, sheets, toasts, empty-state pattern |
| 1 · Main flow | The one main action, start to finish (example: open → add → confirm → done) |
| 2 · Onboarding | Welcome, sign-up / sign-in, permissions (asked at the moment of use) |
| 3+ · One row per feature | Each new feature or flow from its spec |
| States | For each screen: default, empty, loading, error, offline, success |
| Archive | Old versions kept for reference, clearly marked |

Phone frame: 390 × 844 pt (a common iPhone size). Also check one small frame (375 × 667)
and large text.

## 4. Labels on the board

- `DRAFT` — still being designed; do not build.
- `READY` — owner approved; the Developer may build. Add the card id.
- `BUILT` — in the app; matches the board.
- Each artboard title: `<feature> · <screen> · <state>` (example: `Reminders · Add · Error`).

## 5. How the Designer works on the board

1. **Read first.** Read the current board (Artifact read), `docs/Brand-Brain.md`,
   `docs/Design.md` and the spec.
2. **Edit and publish to the same link.** Add or change artboards, then publish to the
   same board link. Record the new version in `docs/Design.md`.
3. **Watch comments.** Read owner comments on the board (ArtifactComments in Claude Code),
   answer each one on the board, change the design, publish again.
4. **Follow the tokens.** Use only design-system colors, type and spacing. A new token is
   added to row 0 and to the Brand Brain first.
5. **Check before READY:** every state drawn; one main action per screen; fewest words;
   touch targets ≥ 44 pt; contrast AA; works in light and dark if the app supports both.
6. **Hand-off.** Write on the card: board link · artboards to build · tokens used · open
   questions. Mark the artboards `READY` only after the owner's OK.

## 6. First board (setup)

1. Row 0: design system from the Brand Brain (colors, type, spacing, 6–8 core components).
2. Row 1: the main flow, 3–6 screens, with empty and error states.
3. Row 2: welcome and sign-in (only if the app needs accounts).
4. Ask the owner to comment on the board. Iterate until the owner says OK.
5. Mark approved artboards `READY` and create build cards for them.

## 7. Designer output format (on the card and in chat)

```
Product: <app>  ·  Screen/flow: <name>  ·  Card: <id>
Goal: <one sentence from the spec>
Design: <board link> — artboards <list>, version <n>
States covered: default / empty / loading / error / offline / success
Open questions: <numbered, or "none">
```

## 8. From board to code (Developer)

- Build only `READY` artboards. If something is unclear, ask the Designer on the card.
- Use the same tokens in code (one `theme.ts` with colors, spacing, type).
- When done, add a screenshot of the built screen to the card next to the board frame.
- Differences from the board are bugs unless the Designer agrees and updates the board.
