---
type: brand-brain
product: <APP_NAME>
owner: Marketing & Sales (words)
visual_owner: Designer (look)
updated: <YYYY-MM-DD>
---

# Brand Brain — <APP_NAME>

Summary: the one file every design, copy, store text and marketing job reads first.
It holds who we talk to, what we say, how we say it and how it looks. Owner decisions
here are dated and win over anything else.

> How to fill: Claude fills each section from the setup interview, marks guesses with
> `(guess)`, and asks the owner to confirm the guesses in one batch. Keep it under two pages.

## 1. Audience, problem and roles

- **Main user:** <who, in one line>
- **Their problem:** <the pain, in their words>
- **What the app does for them:** <one sentence>
- **Other users (if any):** <for example an admin or a helper; one line each>
- **Not for:** <who we do not design for>

## 2. One brand

- **Name:** <APP_NAME> — always written exactly like this.
- **One-line promise:** <short line, for example "Never miss pick-up again.">
- **Product motto:** fewest words, one main action, nothing to read twice.

## 3. Message hierarchy and reusable wording

| Level | Use | Text |
|---|---|---|
| 1 | Main promise (store title, home) | <...> |
| 2 | Three supporting points | <...> / <...> / <...> |
| 3 | Proof (numbers, reviews — only true ones) | <...> |

**Reusable labels** (use the same word everywhere):

| Thing | Word we use | Words we never use |
|---|---|---|
| Main action | <Add> | <Create, New entry> |
| <object> | <...> | <...> |

## 4. Voice and claims

- **Voice:** <three adjectives, for example plain, warm, confident>.
- **Reading load:** one idea per sentence; button labels 1–3 words; screens under ~25 words.
- **Claims we may make:** <only claims we can prove>.
- **Claims we never make:** <for example "guaranteed", medical or money promises, "first", "#1">.
- **Tone in errors:** say what happened and the next step, never blame the user.

## 5. Visual identity (tokens)

| Token | Value | Use |
|---|---|---|
| `--bg` | <#FFFFFF> | Background |
| `--text` | <#111111> | Main text |
| `--muted` | <#6B7280> | Secondary text |
| `--primary` | <#...> | Main action button, key highlight |
| `--accent` | <#...> | Key words and numbers (use rarely) |
| `--danger` | <#DC2626> | Destructive actions and errors |
| `--radius` | <12> | Cards and buttons |
| `--space` | <4 / 8 / 12 / 16 / 24 / 32> | Spacing scale |

- **Type:** <system font (SF Pro / Roboto) by default>; sizes <34 / 22 / 17 / 15 / 13>.
- **Icons:** <one icon set, one stroke weight>.
- **Imagery:** <photos / illustrations / none; style in one line>.
- **Dark mode:** <yes / no>; if yes, every token has a dark value.
- **Logo:** <link or "not yet">.

## 6. Decision log (owner, dated)

| Date | Decision | Source |
|---|---|---|
| <YYYY-MM-DD> | <for example "Primary color is green #16A34A"> | <owner in chat / docs/Decisions/...> |

## 7. Open points and maintenance

- **Open points:** <numbered questions for the owner>
- **Who updates:** Marketing & Sales for words, Designer for look; record each change
  with date and source in section 6.
- **Who reads:** Designer, Product Manager, Developer (UI copy), Marketing & Sales,
  Junior Developer (text changes) — before every design, copy or store-text job.
