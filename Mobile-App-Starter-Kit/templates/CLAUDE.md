# <APP_NAME> — instructions for AI agents

<APP_NAME> helps <main user> <do the main action>. The owner (<OWNER_FIRST_NAME>) is the
only human and decides scope, money, publishing, privacy, secrets, store releases and
deletions. `AGENTS.md` repeats these rules for other AI tools.

## Start of every chat
Read this file, `docs/Current.md`, and the card and task file you work on. Design or copy
work also reads `docs/Brand-Brain.md`. The full way of working is in `docs/kit/`
(`01-Workflow.md` first). Default role: Coordinator; other roles are in `.claude/agents/`.

## Way of working (short)
- Three lanes (`docs/kit/01-Workflow.md` §3): Fast (label, color, one-file bug: one role,
  no task file, one `[fast]` log line), Normal (small feature: short spec in the card),
  Heavy (money, user data, sign-in, releases: full flow). State the lane on the reply's
  second line; when unsure, Normal. A lane never relaxes a hard rule.
- Spec first (Product Manager) for every feature or behavior change (Normal and Heavy).
- Design first: new screens are drawn on the design board (link in `docs/Design.md`)
  and approved by the owner before code.
- Developer builds on `task/<issue#>-<name>`, passes the quality gate, moves the card to
  Resolved. The CTO audits; only the CTO closes. Fix and re-audit repeat until PASS.
- Fewest words: minimal pages, short labels, one main action per screen.
- Simple and surgical code: the minimum that solves the card, no unrequested extras; touch
  only what the card needs (no refactoring neighbours, keep the existing style); every
  changed line traces to the card.
- One task per chat; keep state in `docs/`, not in chat.

## Asking the owner
One batch per task: a plain sentence, a simple example, options with consequences, the
CTO's suggestion first. Technical questions go to the CTO, not the owner.

## Hard rules
- Never commit to `main`; never force-push; open a PR after the first push.
- Before every commit: `git status`, read the staged diff, no `.env`, keys or tokens.
- Never print secrets in chat, files or logs.
- Ask before spending money, publishing, contacting anyone, deleting, store builds or OTA.
- Reply language: <English>. Files and code: English.

## Stack
<Expo SDK <n>, React Native, TypeScript, expo-router; backend: <none / ...>>.
Scripts: `<pnpm typecheck>`, `<pnpm test>`, `<pnpm lint>`.
