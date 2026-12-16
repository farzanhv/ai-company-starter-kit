# 01 — Workflow: how the AI team builds the app

Summary: one owner decides, AI roles do the work. Every change goes
spec → design board → build → quality gate → CTO audit → close. Each task runs in one
of three lanes (Fast / Normal / Heavy, §3): small changes skip steps; risky ones get the
full flow and a plan review. Durable state lives in `docs/`, never only in chat.

## 1. The team

| Role | Model tier | One-line job |
|---|---|---|
| Owner (human) | — | Decides scope, priority, money, publishing, privacy, secrets, store releases, deletions |
| Coordinator | balanced | Default role in chat: routes each request to the right role, keeps `docs/` tidy |
| Product Manager | strongest (every lane) | Writes the spec first; accepts finished features from the product side last |
| Designer | strongest (every lane) | Designs every new screen on the one design board; owns design tokens and brand look |
| Developer | balanced | Writes and tests all app code on a task branch; passes the quality gate |
| CTO | strongest | Decides technical questions, reviews risky plans, audits and alone closes cards |
| Junior Developer | fast/cheap | Text and copy changes, small updates, commit and push; reviewed by Developer or CTO |
| User Tester | balanced | Plays a first-time user, uses only the screen, reports where it got stuck |
| Advisor (optional) | strongest | Independent second opinion on big plans, in a fresh context |
| Marketing & Sales (optional) | balanced | Store text, website, launch plan; keeps the Brand Brain words |

Model tiers are a suggestion. Example in Claude Code: strongest = Opus, balanced = Sonnet,
fast = Haiku. Set them in the `model:` line of each `.claude/agents/*.md` file. For a
Heavy-lane task the Coordinator starts the Product Manager on the strongest model (in Claude
Code: the Agent tool `model: opus` override). The Designer always runs on the strongest model.

## 2. Who decides

- **Owner only:** scope and priority, anything that costs money, public posts and store
  text, privacy and data choices, security exposure, secrets, store builds and releases,
  over-the-air updates, irreversible deletion, merging to `main` (unless the optional standing rule in `07-Release.md` was switched on in writing).
- **CTO:** every technical question (stack, libraries, architecture, data model, tests).
  The Developer asks the CTO, not the owner.
- **Product Manager:** what a feature must do (inside the owner's scope).
- **Designer:** how it looks and reads (inside the Brand Brain).

### How to ask the owner

One batch per task. Each question has:
1. One plain sentence.
2. A simple example.
3. Two or three options with their consequences.
4. The CTO's (or PM's) suggestion first, marked "suggested".

Example: "Should sign-up need an email code? Example: the user types a 6-digit code from
email. A) Yes (suggested): safer, one more step. B) No: faster, more fake accounts."

## 3. The flow for each kind of change

### Three lanes

A question or lookup that changes no file gets a direct answer, with no records. Work that
changes files runs in one lane. The Coordinator states the lane on the reply's second line;
when unsure, Normal. The owner can force a lane with an agreed first word (one for Fast, one
for Heavy).

| Lane | Examples | Process |
|---|---|---|
| Fast | a label, a color, a one-file bug, repetitive work, doc status or typos | one role, low effort; no task or report file; one `[fast]` line in the project log (role, model, minutes, branch, commit or PR, files, checks); short gate: typecheck and related tests; no PM, Designer or Advisor |
| Normal | a small feature in a known area, a simple behavior change | short spec inside the card; Designer only for a big UI change; full gate; one CTO audit with the usual re-audit loop; PM accepts; one task file with a `## Report` section |
| Heavy | money, user data, sign-in and security, infrastructure, data migrations, releases, store and over-the-air steps, anything on the owner's list, changes to these rules | the full flow below, strongest models, plan review, Advisor where needed |

- A lane changes how much process a task gets, never the hard rules, Git rules, the board
  flow or the owner's list. A Fast change merged to `main` still needs its card, the CTO's
  PASS for that PR and green tests.
- A task that grows moves up a lane and says so; it never moves down to skip a step.
- Once a week the CTO reviews all `[fast]` log lines in one batch report and turns any
  wrong-lane work into a new card.

### Flow per kind of change

| Kind of change | Steps |
|---|---|
| New feature or behavior change | PM spec → (big UI: Designer on board → owner OK) → Developer → gate → PM accepts → CTO audit → close |
| Big UI change (new screen or flow) | PM spec → Designer on board → owner OK → Developer → gate → CTO audit → close |
| Small UI tweak (spacing, a label, a color) | Developer or Junior → gate → CTO audit → close (no PM, no Designer) |
| Bug fix, same behavior | Developer → gate → CTO audit → close (no PM) |
| Technical work (refactor, upgrade, CI) | CTO decides → Developer → gate → CTO audit → close |
| Text and copy only | Junior Developer → Developer or CTO review → close |

### Step by step (new feature)

1. **Card.** The Coordinator creates a card in `New` with a one-line goal (see `04-Board-Cards.md`).
2. **Spec.** The Product Manager interviews the owner with at most 5 questions (goal, user,
   must-have, out of scope, how we know it worked), then writes `docs/Specs/<date>-<name>.md`
   from `templates/Spec.md`. Every acceptance criterion is testable.
3. **Feature check.** Before saying yes to a new feature, the PM fills
   `templates/Feature-Check.md`: the difference it makes, the complexity it adds, what
   happens without it or with the simplest alternative, and a verdict (add / later / no).
4. **Design.** For a new screen or flow, the Designer draws it on the design board
   (`02-Design-Board.md`), with every state: empty, loading, error, offline, success.
   The owner approves on the board (comment or chat). No code before that.
5. **Plan (risky work only).** If the change touches data, money, sign-in, permissions,
   migrations or many files, the Developer writes a short plan and the CTO reviews it.
   The plan lists: files per step and their order, risk per step and its undo, which test
   proves each acceptance criterion, error/empty/edge states, and stages that can merge on
   their own.
6. **Build.** The Developer works on a branch `task/<card-id>-<short-name>`, writes tests
   first where practical, and keeps commits small.
7. **Quality gate** (section 4). Then the Developer moves the card to `Resolved` with a
   hand-off comment.
8. **Product acceptance.** For features, the PM checks the build against the spec and
   writes "PM accepts" or the gaps on the card.
9. **CTO audit.** The CTO reads the diff and runs the tests. PASS → card `Closed`, task
   file moved to `docs/Tasks/Closed/`. FAIL → card back to `Active` with findings.
10. **Fix loop.** Developer fixes, re-runs the gate, resolves again; CTO re-audits. This
    repeats automatically until PASS; nobody asks the owner in between.
11. **Merge and release** follow `07-Release.md`.

## 4. Quality gate (Developer, before `Resolved`)

All five, with evidence in the hand-off comment:

1. Typecheck passes (`tsc --noEmit` or the project script).
2. Tests pass on the branch merged with the latest `main`; write the counts
   (example: "142 passed, 0 failed").
3. Self-check against each acceptance criterion: criterion → how it was checked.
4. Code self-check: React hook dependencies, list keys, loading and error states, input
   validation, network timeouts, no secrets or personal data in logs, no debug logs left.
5. `docs/Product-Map.md` updated if a screen or feature changed.

Use "evidence before claims": never write "done" or "works" without the command output.

## 5. CTO audit rules

- Severity: CRITICAL, HIGH, MEDIUM, LOW. Only CRITICAL or HIGH fails an audit.
- Every finding has: `file:line`, the trigger (what input or state), and the outcome
  (what goes wrong for the user).
- MEDIUM and LOW go into a follow-up card, not a FAIL.
- The CTO alone moves a card to `Closed`.

## 6. Product rules every role applies

- **Fewest words.** Minimal pages, short labels, one main action per screen. Remove
  repeated explanations and text-heavy cards.
- **Every state is designed:** empty, loading, error, offline, permission denied, success.
- **Accessibility:** touch targets at least 44×44 pt, contrast AA, screen-reader labels,
  works with large text.
- **Privacy by default:** collect the least data; ask permissions at the moment of use
  with one short reason.

## 7. Records (the project memory in `docs/`)

- `Current.md` is the one-page index. Update it when status changes.
- Every real task has a task file (`templates/Task.md`) that starts with a 3-line
  `Summary:` and has `Status` and `Next` lines. Update them before a chat ends.
- Every audit, review or user test writes a report (`templates/Report.md`).
- Owner decisions go to `docs/Decisions/<date>-<title>.md`, with the owner's words and date.
- One task per chat. When a chat gets long or the task changes, update the task file's
  `Status`/`Next` and start a fresh chat that names the task file.

## 8. Git rules

- Never commit directly to `main`. One branch per task; open a pull request after the
  first push.
- Before every commit: `git status`, read the staged diff, make sure no `.env`, key,
  token or password is staged. Stop on anything that looks like a secret.
- Never force-push. Commit means push the same branch.
- Label each PR in its title: whether it needs a store build or can ship over the air
  (JS/assets only). For risky changes (native change, migration, payment, sign-in) write the
  deploy order on the first line of the description (example: "1. backend, 2. app build, 3. OTA").

## 9. Skills worth installing (optional)

Claude Code skills that help each role, if available to you: brainstorming before new
work, test-driven development, systematic debugging, verification before completion,
frontend design, accessibility review, UX copy, design critique. List them in each
agent file under "Skills (on demand)".
