# 06 — First cards for a new app

Summary: the first 12 cards, in order. They take a new app from an empty repo to a first
test build with one working main flow. Claude fills `<...>` from the setup interview
and creates them as GitHub Issues (`04-Board-Cards.md` §8).

| # | Card | Role | Depends on | Done when |
|---|---|---|---|---|
| 1 | `T-1 Project memory and rules` | Coordinator | — | `CLAUDE.md`, `AGENTS.md`, `.claude/agents/`, `docs/` exist and are committed |
| 2 | `D-1 Brand Brain` | Marketing & Sales + Designer | 1 | `docs/Brand-Brain.md` filled; owner confirmed the guesses |
| 3 | `D-2 Design system on the board` | Designer | 2 | Row 0 on the board: tokens + 6–8 core components; owner OK |
| 4 | `F-1 Spec: main flow` | Product Manager | 2 | `docs/Specs/<date>-main-flow.md` with testable criteria |
| 5 | `D-3 Main flow on the board` | Designer | 3, 4 | 3–6 screens with all states; owner OK; marked `READY` |
| 6 | `T-2 App skeleton` | Developer (CTO decides stack) | 1 | App created from the official Expo template (`npx create-expo-app@latest`) runs on a simulator and in Expo Go; `theme.ts` from tokens; lint, typecheck and test scripts |
| 7 | `T-3 CI checks` | Developer | 6 | GitHub Actions runs typecheck + tests on every PR; `main` protected |
| 8 | `F-2 Build the main flow` | Developer | 5, 6 | Screens match the board; acceptance criteria pass; quality gate in hand-off |
| 9 | `F-3 Data and storage` | Developer (CTO plan review) | 8 | Data saved locally (or backend, if the spec needs it); offline and error states work |
| 10 | `B-0 User test of the main flow` | User Tester | 8 | Report in `docs/Reports/`; new bug cards for each stuck point |
| 11 | `R-1 First internal test build` | Developer (owner yes) | 8, 10 | Internal build installed on the owner's phone (TestFlight / internal testing) |
| 12 | `D-4 Store listing draft` | Marketing & Sales + Designer | 2, 5 | Store title, subtitle, description and screenshots drafted; not submitted |

## Card bodies

Use the card template in `04-Board-Cards.md` §3. Starter acceptance criteria:

**T-2 App skeleton**
- [ ] `npx expo start` opens the app on iOS simulator and Android emulator.
- [ ] Typecheck, lint and test scripts exist and pass on an empty test.
- [ ] One `theme.ts` holds the Brand Brain tokens; no raw colors in screens.
- [ ] `.env` is in `.gitignore`; an `.env.example` lists names only, no values.

**F-2 Build the main flow**
- [ ] Every `READY` artboard of the main flow is built and matches the board.
- [ ] Empty, loading, error and offline states shown as designed.
- [ ] Touch targets ≥ 44 pt; screen-reader labels on all buttons.
- [ ] Tests cover the main action's success and failure.

**B-0 User test**
- [ ] Goal written in plain words (example: "add a reminder for tomorrow 3 pm").
- [ ] Tester used only the screen; report lists each stuck point with a screenshot.
