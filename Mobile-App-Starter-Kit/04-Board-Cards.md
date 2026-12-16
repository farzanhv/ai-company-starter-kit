# 04 — Board and cards

Summary: every piece of app work is one card on one board. Cards move
New → Active → Resolved → Closed. The Developer resolves with evidence; the CTO audits
and alone closes. Default tool: GitHub (Issues = cards, Projects = board, pull requests
= code review, Actions = checks); setup commands are in §8.

## 1. Columns (states)

| State | Meaning | Who moves the card here |
|---|---|---|
| New | Idea or request, not started | Coordinator, PM, anyone |
| Spec | PM is writing the spec (features only) | Product Manager |
| Design | Designer is drawing it on the board (big UI only) | Designer |
| Active | Being built | Developer / Junior Developer |
| Resolved | Built, quality gate passed, waiting for audit | Developer |
| Closed | CTO audit PASS | CTO only |
| Blocked | Waiting on an owner decision; the question is in the card | Anyone |

If your tool has fewer columns, use `New / Active / Resolved / Closed` and put Spec and
Design as labels.

## 2. Card types and prefixes

| Prefix | Type | Example title |
|---|---|---|
| `F-` | Feature or behavior change | `F-12 Add reminder from the home screen` |
| `D-` | Design only | `D-04 Empty state for reminders list` |
| `B-` | Bug | `B-07 Crash when time field is empty` |
| `T-` | Technical (refactor, upgrade, CI) | `T-03 Upgrade Expo SDK` |
| `C-` | Copy / text only | `C-02 Shorter sign-in labels` |
| `R-` | Release step | `R-01 First TestFlight build` |

## 3. Card template

```
Title: <prefix>-<n> <short outcome, verb first>

Goal: <one sentence: what the user can do after this>
Why: <one sentence; link to owner decision or spec>
Spec: docs/Specs/<file>.md            (features)
Design: <board link> — artboards <list> (UI)
Task file: docs/Tasks/<file>.md        (real work)

Acceptance criteria:
- [ ] <testable criterion 1>
- [ ] <testable criterion 2>
- [ ] All states: empty / loading / error / offline

Out of scope: <list>
Risk: low | medium | high   (high → CTO plan review first)
Owner: <role>
```

## 4. Hand-off comment (Developer → Resolved)

```
Hand-off: <card id>
Branch / PR: <branch> / <PR link>
What changed: <2–4 lines, user words>
Quality gate:
1. Typecheck: pass
2. Tests on merge with main: <N passed, 0 failed>
3. Acceptance: <criterion → how checked> (one line each)
4. Code self-check: hooks deps, keys, loading/error, validation, timeouts, no secrets/debug logs — ok
5. Product map: updated / not needed
Screenshots: <built screen next to board frame>
Known limits: <or "none">
```

## 5. Audit comment (CTO)

```
Audit: <card id> — PASS | FAIL
Checked: diff <PR link>, tests re-run <N passed>, acceptance <n/n>
Findings:
- [HIGH] src/screens/Add.tsx:48 — trigger: empty time field → outcome: app crashes
- [LOW]  src/theme.ts:12 — trigger: dark mode → outcome: muted text contrast 3.9:1
Result: PASS → Closed, task file → docs/Tasks/Closed/
        FAIL → Active; fix CRITICAL/HIGH; MEDIUM/LOW → new card <id>
```

## 6. PM acceptance comment (features)

```
PM accepts: <card id> — yes | gaps
Checked against: docs/Specs/<file>.md
Gaps: <criterion → what is missing>, or "none"
```

## 7. Board rules

- One card = one outcome a user or the team can see. Split anything bigger than ~2 days.
- Every card in `Active` has exactly one owner role.
- `Blocked` cards hold the owner question in the format from `01-Workflow.md` §2.
- Nobody closes their own card. The CTO closes after PASS.
- The fix → re-audit loop runs automatically until PASS.
- Keep `docs/Current.md` pointing at the board and the top 3 cards.

## 8. GitHub setup (Issues + Projects)

Run once, after the owner says the repo name and visibility (private by default).
Replace `<owner>` and `<repo>`. Needs `gh auth status` to show you are signed in; the
board needs the `project` scope (`gh auth refresh -s project`).

```bash
gh repo create <owner>/<repo> --private --clone
```

```bash
for l in "type:feature" "type:design" "type:bug" "type:tech" "type:copy" "type:release" "risk:high" "blocked"; do gh label create "$l" --repo <owner>/<repo> --force; done
```

```bash
gh project create --owner <owner> --title "<APP_NAME> board"
```

Then, in the project's web page, set the `Status` field options to
`New, Spec, Design, Active, Resolved, Closed, Blocked` (the CLI cannot rename them).

Create a card and add it to the board:

```bash
gh issue create --repo <owner>/<repo> --title "F-1 <outcome>" --label "type:feature" --body-file card.md
```

```bash
gh project item-add <project-number> --owner <owner> --url <issue-url>
```

GitHub habits:
- The issue number is the card id; branch `task/<issue#>-<short-name>`.
- The PR description starts with `Closes #<issue#>` only when the CTO will merge after
  PASS; otherwise use `Refs #<issue#>` so the card does not close by itself.
- Hand-off, PM acceptance and audit comments go on the issue (`gh issue comment`).
- Only the CTO sets `Status` to `Closed` and closes the issue (`gh issue close`).
- Turn on branch protection for `main`: pull request required, checks must pass.
- A GitHub Actions workflow runs typecheck and tests on every PR (see `templates/ci.yml`).
