# Mobile App Starter Kit (for Claude Code)

_Version 1.0 (2026-12). Generic and shareable: no company, product, person or account names._

Summary: a ready-made way of working for building a mobile app with an AI team in
Claude Code. One human owner decides; AI roles (Product Manager, Designer, Developer,
CTO, Junior Developer, User Tester) do the work through specs, one design board and board cards.

## How to use this kit (for the owner)

0. Not technical? Read `00-Start-Here.md` first; it has the exact message to paste.
1. Copy this whole folder into your computer, for example to `~/my-app-kit/`.
2. Create an empty folder for your project (or open your existing app repo) in Claude Code.
3. Paste this one line into Claude Code:

   > Read every file in `<path to this kit>` starting with README.md, then run the
   > "Setup steps for Claude" section. Interview me first; do not write code yet.

4. Answer Claude's short interview (about 10 questions). Claude then creates the files,
   the board and the first cards for you.
5. Work one task per chat. Start each chat with a short request, for example
   "PM: spec the sign-up screen" or "Designer: put the home screen on the board".

## Already have an AI company from the AI Company Starter Kit?

Then use this kit as an **add-on for one app**, not a second company. Paste this line instead:

> Read every file in `<path to this kit>` starting with README.md. We already have our
> company Vault. Run "Add-on setup for an existing company" only: add what is missing,
> keep our existing rules and roles, and show me the changes before you write them.

### Add-on setup for an existing company (for Claude)

- **Keep, do not duplicate:** `CLAUDE.md`, `AGENTS.md`, the Charter, roles in `Vault/Agents/`
  and `.claude/agents/`, and `Vault/Tasks`, `Reports`, `Decisions`. Company rules win.
- **Map the folders:** this kit's `docs/` = `Vault/Products/<App>/` (`Current.md`,
  `Brand-Brain.md`, `Design.md`, `Product-Map.md`, `Release-Checklist.md`, `Specs/`).
  Tasks, reports and decisions stay in the company `Vault/Tasks`, `Vault/Reports` and
  `Vault/Decisions/<App>/`. Copy the kit to `Vault/Templates/Mobile-App-Starter-Kit/` and
  change the `docs/kit/` paths in the agent files to that folder.
- **Roles:** do not copy `agents/*.md` over existing ones. Add only the roles that are
  missing (often Designer, Junior Developer, User Tester). For existing roles, add the
  app duties from `05-Roles.md` to their role cards.
- **Add the app parts:** design board first (`02`), Brand Brain (`03`), GitHub cards (`04`),
  quality gate and CTO audit rules (`01` §4–5), first cards (`06`), release rules (`07`).
- **The app code** goes in its own repo under `Products/<App>/`, with its own `AGENTS.md`
  and a one-line `CLAUDE.md` pointer to it.
- Show the owner the list of changes first; write them after the owner's yes.

## What is inside

| File | What it is for |
|---|---|
| `00-Start-Here.md` | For a non-technical owner: what you need and the message to paste |
| `README.md` | This guide and the setup steps for Claude |
| `01-Workflow.md` | The whole strategy: who does what, in which order, and the gates |
| `02-Design-Board.md` | How the UI is designed first on one design board |
| `03-Brand-Brain.md` | Template for the brand file every design and copy job reads |
| `04-Board-Cards.md` | Card states, card template, hand-off and audit comments |
| `05-Roles.md` | Role cards: the job, inputs, outputs and limits of each AI role |
| `06-First-Cards.md` | The first 12 cards to put on the board for a new app |
| `07-Release.md` | Release checklist, over-the-air update rules and store steps |
| `agents/*.md` | Ready Claude Code subagent files; copy to `.claude/agents/` |
| `templates/*.md` | Spec, task, report, feature check, CLAUDE.md and AGENTS.md templates |

## Setup steps for Claude

You (Claude) are setting up this way of working for the owner. Follow these steps in order.

### Step 1 — Interview (one batch, plain words)

Ask these in one message. Give a short example for each. Accept "you decide" and then
pick a sensible default and say which one you picked.

1. App name and one sentence: who it is for and what it helps them do.
2. The main user and their main problem (example: "busy parents who forget pick-up times").
3. The one main action of the app (example: "add a reminder").
4. Platforms: iOS, Android or both. Do you have Apple and Google developer accounts?
5. Stack. Default: Expo (React Native, TypeScript) with expo-router from the official
   Expo template (`npx create-expo-app@latest`); no third-party starter kit; a small backend
   only when needed. Do you already have code?
6. GitHub: the repo name (new or existing) and whether you are signed in to the `gh`
   CLI (`gh auth status`). Cards are GitHub Issues on a GitHub Projects board.
7. Design board: Claude Design canvas artifact (default) or Figma.
8. Brand: any name, colors, logo, tone of voice you already like? Any apps you admire?
9. Money: any paid service you already use? Monthly limit for tools and hosting?
10. What must never happen (example: "never email users without my yes")?

### Step 2 — Create the project files

In the project root create:

```
CLAUDE.md                 from templates/CLAUDE.md (fill the blanks from the interview)
AGENTS.md                 from templates/AGENTS.md (same rules, for other AI tools)
.claude/agents/           copy every file from agents/
.github/workflows/ci.yml  from templates/ci.yml (typecheck + tests on every PR)
docs/                     the project memory (keep it in git)
  kit/                    a copy of this whole kit (the agents read it from here)
  Current.md              one-page index: status, links, open questions
  Brand-Brain.md          from 03-Brand-Brain.md, filled from the interview
  Design.md               design board link and version list (02-Design-Board.md)
  Product-Map.md          every screen and feature, one line each
  Release-Checklist.md    from 07-Release.md
  Decisions/              one file per owner decision (date-title.md)
  Specs/                  one file per feature spec (templates/Spec.md)
  Tasks/                  open task files (templates/Task.md)
  Tasks/Closed/           tasks the CTO closed
  Reports/                audit, review and test reports (templates/Report.md)
```

### Step 3 — Create the board and the first cards

1. Create the GitHub repo (if new), labels and the GitHub Projects board with the
   commands in `04-Board-Cards.md` §8. Ask the owner before making anything public.
2. Add the cards from `06-First-Cards.md` as GitHub Issues, filled for this app.
3. Put the repo and board links into `docs/Current.md`.

### Step 4 — Create the design board

Follow `02-Design-Board.md` section "First board". Start with the design system artboard
and the main flow. Put the link and version into `docs/Design.md`.

### Step 5 — Show the owner what is next

Reply with: what you created (links), the first three cards in order, and the one
question you still need answered. Then stop and wait.

## Golden rules (short)

- The owner decides scope, money, publishing, privacy, secrets, store releases and deletions.
- Design first: every new screen is drawn on the design board and approved before code.
- Three lanes: Fast for tiny changes, Normal for small features, Heavy (full flow) for money,
  user data, sign-in and releases. A lane never relaxes a hard rule.
- Spec first: every feature or behavior change starts with a Product Manager spec (not in the Fast lane).
- Fewest words: minimal pages, short labels, one main action per screen.
- One task per chat; durable state lives in `docs/`, not in the chat.
- Nobody closes their own card: the Developer resolves, the CTO audits and closes.
- Never print or commit secrets. Never commit directly to `main`.
