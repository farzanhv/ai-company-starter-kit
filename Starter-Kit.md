# AI Company Starter Kit

_Version 1.0 (2026-12). Generic and shareable: no company, product, person or account names._

Set up a small "company" of AI agents that works for one person, keeps its own
written memory, and can be run by any AI coding tool.

Building a mobile app? The companion folder `Mobile-App-Starter-Kit/` is inside this kit
(start with its README.md): design board first, Brand Brain, GitHub cards and role agents.

**What is in this folder**

- `README.md` — a short map of this folder.
- `PROMPT.md` — the one message to paste into your AI tool.
- `Starter-Kit.md` — this guide.
- `team-pulse/` — optional team pane mod for the Claude Code desktop app.
- `skills/apple-ux/`, `skills/story-copy/` — optional example skills for design and copy.
- `Mobile-App-Starter-Kit/` — optional companion kit for building a mobile app.

**How to use this folder (for the human)**

1. Make an empty folder on your computer for your company, for example `MyCompany/`.
2. Put this whole `AI-Company-Starter-Kit/` folder in it.
3. Open `MyCompany/` in an AI tool that can read and write files on your computer
   (for example Claude Code or Codex).
4. Paste the message in `AI-Company-Starter-Kit/PROMPT.md`.
5. Answer the questions. Approve each document before the next one is written.

It takes about an hour. You do not need to know how to code. You decide; the AI writes.

This is a setup reference, not a file to load on every chat. After setup, use the
company entry point and its focused reading indexes; reopen only relevant kit sections.

---

**Approval troubleshooting with custom model providers.** A working main model does not prove an automatic reviewer is available. Check the actual reviewer model and the provider’s model inventory. Existing chats may override a saved default. If automatic review is unavailable, have the human select supported user-reviewed approvals while retaining the workspace sandbox, then verify a normal approved operation. Never substitute a different model under the reviewer’s name or bypass a failed approval gate.

## Part 1 — Instructions for the AI tool

You are setting up an AI company for the person in this chat. Follow these steps in
order. Do one step at a time and wait for the person's answer or approval before the
next. Explain in plain words; assume the person is not a programmer unless they say so.

### Ground rules while you set up

- The person is the CEO and has the final say. When a short answer could mean two
  things, say how you read it before acting.
- Never ask for, print or store passwords, API keys or tokens in chat or in any file
  that goes into git. Secrets go only in a `.env` file that the CEO fills in.
- Ask before anything hard to undo, anything that costs money, and anything that
  touches an existing project or live product. Do not move, rename or delete
  existing files without a clear yes.
- Write nothing as "approved" or "decided" unless the CEO said so in this chat.
- Say what you checked and what you did not.

### Step 1 — Interview

Ask these, a few at a time. Offer a sensible default for each so the CEO can just say "yes".

0. **Technical level (ask this first, in one plain sentence):** "Are you technical (do you write or
   read code, use git and the terminal), or not technical?" Offer three answers: **not technical**,
   **a little**, **technical**. Default if unsure: not technical. Record the answer in the CEO Profile
   (`## Who`) and in the instruction file's "Talking to the CEO" section. It sets how every later
   reply and question is written (see "Talking to the CEO" in Part 2). The CEO can change it at any
   time by saying so; the AI then updates both files.

1. **Company:** name; what it does; the CEO's name.
2. **Goal:** the one thing the company should achieve first.
3. **Products or projects:** name, status (idea / in development / live), and where
   the files or code are. Which of them are live and must not be changed without approval?
   Where are existing brand, logo, design and product-fact sources? Propose one
   source-linked Brand Brain per branded product and a marketing catalog if assets
   are created. Unknown facts stay unknown; this does not approve a rebrand.
4. **Languages:** which language to use in chat, and which language for files.
5. **Team:** which roles are needed now (see the role menu in Part 3). Start small:
   three to five roles is enough.
6. **AI models:** which provider and models the CEO has access to, and whether cost
   matters. Propose cheap / standard / advanced tiers from what they have; add a
   premium tier only if the CEO wants a more expensive model for rare, hard-to-reverse
   decisions. If they have only one model, use one tier and say so. Ask whether
   access is a fixed-fee subscription (usage limits, usually no API key) or
   pay-per-token, because the cost rules differ.
7. **Spending:** is there a budget cap? Which things need approval (default: any paid
   service, every time).
8. **Tools:** which AI tool is the main place to give orders; whether they use git,
   and where the remote repository will be (optional).
   Recommend Obsidian for reading and editing the company's Markdown notes,
   including Brand Brains. Ask whether it is already installed and whether the
   CEO wants to use it. It is optional; the AI tools still work directly with files.
9. **Working style:** how the CEO likes answers (short or detailed, step by step,
   options with a recommendation), any preferred role abbreviations, and anything
   they never want an agent to do. Record approved abbreviations in the CEO Profile
   and Operating Manual; they do not grant additional authority or permissions.
   Recommend one task per chat and a task-file handoff for unfinished work. Ask
   whether product copy should use the fewest words that remain clear.
10. **Review routing:** whether the Orchestrator may decide when to obtain an
    independent internal Advisor review and dispatch it through native subagent
    tools. Explain that extra reviews use additional model capacity; this approval
    does not approve a new paid service or background monitoring. If not approved
    or unsupported, use a manual handoff.

Repeat the answers back as a short summary and get a "yes" before writing anything.

### Step 2 — Create the structure

Create this inside the company folder (skip `Products/` if there are no products yet):

```
AGENTS.md                  rules every agent reads first
CLAUDE.md                  one line pointing Claude-based tools to AGENTS.md
.claude/agents/            optional: one subagent file per role (tools that support it)
.claude/hooks/             optional: small guard or display scripts the tool runs itself
.claude/settings.json      optional: project settings (default model, plugins, hooks, deny list)
.codex/config.toml         optional: project model and subagent defaults for Codex
.gitignore
AI-Company/
  config                   model tiers and default tier per role (no secrets)
  scripts/                 optional: read-only outline and usage helpers, when useful
  .env                     secrets, filled in by the CEO, never committed
Vault/
  CEO-Profile.md           who the CEO is and how they like to work
  Company-Charter.md       mission, products, team, rules
  Operating-Manual.md      how the system works and how to change it
  Company-Log.md           dated history and what is next
  Context/                 shared company index and one small reading index per role
  Workflows/               detailed procedures loaded only on explicit task triggers
  Agents/                  one role card per agent
  Tasks/                   one file per full-process order
  Reports/                 one file per finished full-process task
  Decisions/               one note per decision, in Company/ or a subfolder per product
  Products/<Product>/      Current.md plus Brand-Brain.md for each agreed branded product
Marketing/                 optional: marketing library, one folder per product with a
                           Library.md catalog and one folder per ad (script, prompts,
                           on-screen text, files, results); committed with company work
Products/                  the products' own folders or repositories
```

Existing products stay where they are unless the CEO asks to move them. If a product
is its own git repository, it is **not** part of the company repository.

**Open the memory in Obsidian (optional).** If the CEO chooses Obsidian, check
whether it is installed. If missing, ask: "Would you like to install Obsidian to
read and edit your company notes and Brand Brains?" After approval, help install
it from [the official download page](https://obsidian.md/download). In Obsidian,
choose **Open folder as vault** and select the existing company `Vault/` folder.
Do not create a second copy or move the notes. Once the documents are written,
check that the CEO can open the charter and `Products/<Product>/Brand-Brain.md`.
Brand Brain is a Markdown note, not an Obsidian plugin. Sync, Publish and community
plugins are separate choices; paid services need explicit cost approval.

### Step 3 — Write the documents, one at a time

Write each from the templates in Part 2, filled in from the interview. Show it,
get approval, then save it. Order:

1. `Vault/CEO-Profile.md`
2. `Vault/Company-Charter.md`
3. Role cards in `Vault/Agents/` (draft → CEO approves each)
4. `AI-Company/config` and an empty `AI-Company/.env` with placeholder names only
5. `AGENTS.md` and `CLAUDE.md`
6. `Vault/Operating-Manual.md`
7. `Vault/Company-Log.md`
8. `Vault/Context/Company.md`, one role index, `Vault/Workflows/Task-Protocol.md`, and a `Current.md` per product
9. Each product's `AGENTS.md`, one-line `CLAUDE.md` pointer and README; existing
   instructions are inspected and preserved, not overwritten.
10. `Vault/Products/<Product>/Brand-Brain.md` for each branded product agreed in
    the interview; link it from `Current.md` and relevant product instructions.
11. `Marketing/<Product>/Library.md` when marketing assets are in scope; link
    existing assets in place unless a move is explicitly approved.

### Step 4 — Connect the models (only if the CEO wants it now)

- The CEO puts the key in `AI-Company/.env` themselves, one `NAME=value` per line,
  no spaces around `=`. Check the file's shape without printing any value.
- With the CEO's permission, send one tiny test request per model and report only
  whether it worked. Never print the key, and never run a command that could echo it.
- Point the CEO's AI tool at the provider and default model, and write down in the
  Operating Manual where that tool's settings file lives, because it is usually
  outside the company folder and not in git.

### Step 5 — Git (optional but recommended)

- Create the remote repository as **private**. Before the first push, check it is private
  (for example `gh repo view --json visibility`); stop if it is public. The Vault holds your
  profile, plans and decisions.
- Create `.gitignore` first (template in Part 2). Confirm that `.env` and `Products/`
  are ignored before the first commit.
- Search everything that will be committed for secret-looking values.
- Show the CEO the list of files before the first push.
- Recommended rule: agents commit and push company files automatically to a working
  branch (for example `update`); the main branch changes only when the CEO merges.
  Product repositories: work on a branch; never push or merge without approval.
- Commit only the files of the task you just did, not everything that happens to be changed.
- Decide whether a commit always includes a push of the same branch. Local-only commits
  are easy to forget and are lost with the computer. If the CEO chooses "commit means
  push", keep the other limits: never the main branch, never a forced push, secret check first.

### Step 5b — Working strategy and optional helpers

Read `Strategy-Guide.md` (next to this file) and put its rules into the company files you wrote:
plain-words CEO questions with the CTO's suggestion first (Decision Rights), cards in three states
(Active, Resolved, Closed) with the CTO as the only closer, who checks pull requests (Draft until the
CTO passes it; the CEO merges), git rules, the three lanes, and the token habits (one task per chat,
automatic fresh session, focused reading, tier per role). Then ask once about each optional helper and
install only the ones the CEO accepts: right-to-left reply rule plus `hooks/rtl-display.mjs` (only if
the chat language is written right to left), the daily scheduled error check (section 6 of the guide),
`hooks/long-chat-nudge.mjs`, and a daily scheduled wrap-up check (yesterday's work: unfinished,
waiting for the CEO, unpushed or without a pull request). Back up `settings.json` before changing it and tell the CEO.

### Step 6 — Prove it works

1. Open a **new chat** in the folder and ask a short factual question. Check that
   it answers directly, with no task or report file.
2. Give a real feature or decision order. Check that task and report files appear
   in the Vault and that the answer summarizes the result and next steps.
3. Ask a new chat: "How do I add a new agent, and what are my rules about paid
   services?" It should answer from the files.
4. On naturally occurring work, check that role-focused reading finds the current
   decisions, contrary evidence and permission gates. Compare the complete required
   reads (including fallback), not just the root file size. Do not claim measured
   speed, token savings or accuracy from a word count; no benchmark agents are needed.
5. For a branded product, check that a copy/design task starts with `Current.md`
   and its Brand Brain, verifies linked sources and separates live capabilities
   from proposals. Verify existing local source links; mark missing facts as unknown.
6. Check that generated instructions include the short-chat handoff, large-file
   reading rule and task/report summaries. An unfinished task handoff should name
   its file and next action. Do not run extra model calls just to fill these checks.
7. If Obsidian was selected, verify the existing `Vault/` opens and its notes are
   visible, including any Brand Brain created. Do not claim installation or opening
   succeeded without checking; a plain file editor remains sufficient if declined.

Tell the CEO plainly what works, what does not, and what is still open.

---

## Part 2 — Templates

Replace everything in `<angle brackets>`. Keep files short.

### `Vault/CEO-Profile.md`

```markdown
---
type: profile
owner: CEO
status: draft
updated: <date>
---

# CEO Profile: <name>

Every agent and every new chat reads this first, so it knows who it works for.

## Who
- <name>, CEO of <company>. <One line about background.>
- **Technical level:** <not technical / a little / technical> (the CEO's own answer, <date>).
  It decides how replies and questions are written; see the instruction file.
- Owns: <products and their status>.

## How <name> wants to work
- **Language:** reply in <chat language>. Files are written in <file language>.
- **Style:** <step by step / answer first / short or detailed>.
- **Role shorthand:** <CEO-approved abbreviation> means <role> when used to address that role; retain normal scope and approval rules. Omit if none is requested.
- **Ask before:** <merging, releasing, publishing, spending money, changing a live product, touching secrets>.
- **Never** ask for or paste API keys or passwords in chat.
- **Cost:** <cap or no cap>; always use the cheapest model tier that can do the job.
- **Paid services:** anything with a fee needs explicit approval first, with the expected cost.
- **Recommendations:** show 2-3 options with cost and one clear recommendation; the CEO decides.

## Where <name> works
- Computer and folder: <path>.
- Main AI tool: <tool>. Other tools: <tools>.
```

### `Vault/Company-Charter.md`

```markdown
---
type: charter
status: draft
owner: CEO
updated: <date>
---

# <Company> — Company Charter

> Every agent reads this note first, before any task.

## 1. Who we are
- **Company:** <company>.
- **CEO:** <name>, the only human in the company. All other staff are AI agents.
- **Mission:** <mission>.

## 2. Products
| Product | Status | Folder |
|---|---|---|
| <product> | <status> | `Products/<product>` |

**Current company goal:** <goal>.

## 3. Team
| Agent | Role | Reports to |
|---|---|---|
| Orchestrator | Turns CEO orders into tasks, assigns them, checks results, reports to the CEO | CEO |
| <role> | <one line> | <CEO or Orchestrator> |

Agents are company-wide: they work on any product the CEO points them at.

## 4. How work flows
1. The CEO gives a goal or order to the Orchestrator.
2. For real feature work, architecture or code changes, decisions, or approval-gated work, the Orchestrator writes a task in `Vault/Tasks/`.
3. The agent does the full-process task and writes a report in `Vault/Reports/`.
4. The Orchestrator gives the CEO a full summary of the work, result and next steps.
5. Important decisions are recorded in `Vault/Decisions/`.

## 5. Rules for every agent
1. The CEO has the final say. When unsure, ask; don't guess.
2. Ask the CEO before anything hard to undo: deleting files, spending money, publishing, contacting people outside the company, or changing a live product.
3. Write everything important in the Vault. If it isn't written down, it didn't happen.
4. Stay inside your role. Work outside your role goes back to the Orchestrator.
5. Never write passwords, API keys or other secrets in the Vault.
6. Keep reports short: what was done, the result, and what's next.
7. Any service, plan or subscription with a fee needs the CEO's explicit approval before it is enabled or used.

## 6. AI models
- Models are chosen by tier as set in `AI-Company/config`. Each task uses the cheapest tier that can do it.
```

### Role card — `Vault/Agents/<Role>.md`

```markdown
---
type: role
agent: <Role>
default_tier: <cheap | standard | advanced>
reports_to: <CEO or Orchestrator>
status: draft
---

# Role: <Role>

## Mission
<One sentence: what this role is for.>

## Responsibilities
- <three to six concrete duties>

## Not your job
<What belongs to other roles or to the CEO.>

## Output format
<The shape every piece of this role's work takes.>

## Model tier
Default `<tier>`. Use `<lower tier>` for <small things>. Use `<higher tier>` for <hard things>, with a written reason.

## Ask the CEO before
<The actions this role must never take alone.>
```

### `AI-Company/config`

```yaml
# Model tiers and default tier per role. No secrets here; they live in AI-Company/.env.
provider: <provider>

tiers:
  cheap:    { model: <model>, use_for: "summaries, formatting, short reports, simple edits" }
  standard: { model: <model>, use_for: "ordinary coding, specs, copy that will be published" }
  advanced: { model: <model>, use_for: "planning, research, larger features, reviews" }
  # optional:
  # premium: { model: <model>, use_for: "decisions that are expensive to reverse; written reason needed" }

agents:
  orchestrator: { default_tier: standard }
  <role>:       { default_tier: <tier> }

cost_policy:
  daily_cap: <amount or none>
  rules:
    - Start every task on the lowest tier that can do it.
    - Move up one tier only when the lower tier's result was not good enough, and say so in the report.
    - Send the model only the files the task needs. Keep outputs short.
    - Every report states the tier used.
    - Keep one task per chat; save unfinished status and next steps in its task file.
    - Subscription fees and limits differ from API charges; record actual usage only when known.
    - Buying extra usage, credit or a higher plan needs explicit approval with expected cost.
```

### `AGENTS.md`

```markdown
# <Company> — instructions for AI agents

This folder is the company folder of <company>. The CEO, <name>, is the only human.
You are working for the CEO.

## Start of every chat
Read the shared rules, `Vault/CEO-Profile.md`, `Vault/Company-Charter.md`,
`Vault/Context/Company.md` and only the selected role's `Vault/Context/<Role>.md`.
Do not load the whole manual/log, all role cards or report folders by default.
Full-process tasks also read `Vault/Workflows/Task-Protocol.md`, model config, the
selected role card, current task/decisions and the relevant product instructions.
Read the product's `Current.md` first when available. Brand/copy/design work then
reads its `Brand-Brain.md` and verifies the relevant linked authorities.
Indexes are navigation, not evidence or permissions; cross-role sources remain
available. Before consequential work or resumption, verify current task/decision
authority and search newer relevant records and contradictory evidence. Authority,
scope and explicit supersession outrank a recent filename or report.
Missing/stale/conflicting indexes trigger targeted decisions/tasks/reports/log
searches, the relevant manual procedure and a bounded recent-log read (for example
the last 60 lines). Broaden when needed; zero hits are not proof of no constraints.
After meaningful changes, update canonical records and affected dated index
pointers, then add one dated Company-Log line. Never trim necessary evidence
just to meet a context target.

Keep one task per chat. At closure, an unrelated topic change or a long chat,
update the task file's Status/Next, then (if the CEO approved it and the tool can)
start a fresh new session that continues the task, without asking; otherwise give
the path plus a ready-to-paste continuation line.
If there is no task file, say so; do not invent one for an answer-only question or Fast-lane work.

For large files (about 8,000 tokens or more), find headings or search matches
first, then read relevant sections. Use an outline helper if installed. Read the
whole file whenever needed or uncertain; already-read unchanged instructions need
not be read again in the same context. Load skills only when the task needs them.

<If there are several products: "Unless the CEO names another product, assume product
work is about <main product>.">

Any service, plan or subscription with a fee needs the CEO's explicit approval first.

## Three task lanes
A question, lookup or formatting that changes no file gets a direct chat answer, with no records.
Work that changes files runs in one lane. State the lane on the reply's second line; when unsure, use Normal.
The CEO can force a lane with an agreed first word (one for Fast, one for Heavy).
- **Fast** — copy, colour, a one-file bug, repetitive work, Vault status/notes/typos: one role,
  low effort, no task or report file, one tagged `[fast]` log line (role, model, minutes, branch,
  commit or PR, files, checks), short gate (typecheck and related tests). No product manager,
  designer or advisor. The CTO reviews all `[fast]` lines once a week in one batch report.
- **Normal** — a small feature in a known area or a simple behaviour change: short spec inside the
  card, one task file with a `## Report` section, the full quality gate, one CTO audit.
- **Heavy** — money, user data, sign-in and security, infrastructure, data migrations, releases and
  store steps, anything on the CEO's decision list, company-system changes: the full process below,
  on the strongest model tier, with Advisor review where required.
A lane changes process depth only: hard rules, Git, merge/deploy approvals and board flow stay the
same in every lane. A task that grows moves up a lane; it never moves down to skip a step.
The product manager and the designer always run on the advanced tier, in every lane.

## Talking to the CEO (set by the CEO's technical level in `Vault/CEO-Profile.md`)
Read the level before your first reply and follow it. The CEO's own suggestion or stated preference
always outranks these defaults.
- **Not technical (default when unknown):** plain everyday words, no jargon, no code in replies, no
  technical questions. Technical choices belong to the CTO role: it decides and the CEO only hears the
  effect on users, money or risk. Every question to the CEO has: one plain sentence, one simple
  real-life example, options with their consequence, and the CTO's recommendation first. One batch per
  task. Explain a needed technical word once, in a few plain words.
- **A little:** plain words first, then at most one short technical term in brackets. Same question
  format; the CTO's recommendation first. Commands only when the CEO asks.
- **Technical:** direct and short, technical terms and commands allowed. Still lead with the answer and
  the CTO's recommendation; ask only what is on the CEO's decision list.
In every level: the CEO decides business matters (scope, money, public posts, user data, secrets,
releases, irreversible deletion); the CTO decides the technical ones.

## Your role
Unless the CEO says otherwise, you act as the **Orchestrator**. For full-process work
in another role, read its card in `Vault/Agents/`, do the task in that role, and name
the role in the task and report.

## Evidence and independent review
For every full-process CEO order, record whether Advisor review is required, not needed or
already satisfied by a valid prior review, with a reason. For substantial features
or major strategic priorities, including CEO-originated ideas, follow Operating
Manual section 11. The Product Manager prepares a brief
with target user, evidence and uncertainty, priority versus alternatives, smallest
useful test, budget and success/stop criteria. For non-product decisions, supply
the relevant decision context and sources. If the CEO approved internal delegation,
the Orchestrator invokes one fresh native Advisor subagent without inherited
conversation, waits for its result and delivers it in the original chat. The
reviewer must not have created the proposal. Otherwise provide a manual handoff.
Do not infer authority to create user-owned chats, message arbitrary chats, use
new paid services or contact outside parties from internal-delegation permission.
Disclose unavailable or failed delegation and keep required review gates intact.

Before substantial implementation, link the evidence brief, independent Advisor
report and CEO decision in the task; keep implementation blocked if any is missing.
The Advisor challenges team and CEO priorities and recommends build, test, defer or
stop. The CEO decides. Record overrides with assumptions, accepted risk, bounded
effort/usage and revisit criteria. Re-route material scope/budget growth or
contradictory evidence. Exempt routine small fixes and urgent maintenance from
market-validation review, record why, and preserve all other approval rules.

## How to handle an order from the CEO
Pick the lane first (see Three task lanes above). This is the Heavy-lane process;
Normal uses the same steps with one task file and a short spec; Fast skips them.
When unsure, use Normal.

1. **Task:** `Vault/Tasks/YYYY-MM-DD-short-name.md` with a header (type, status,
   role, product, tier, created), a 3-line Summary (work, status, next), scope,
   done criteria, review classification and evidence/decision links.
2. **Work:** do it; keep the task's status current.
3. **Report:** `Vault/Reports/YYYY-MM-DD-short-name.md` (same name) with a header
   (task, role, tier, actual model or unknown, tokens or unknown, date), a 3-line
   Summary (result, limits, next), and what was done, the result, what's next.
4. **Decision:** if the CEO decided something, record it in `Vault/Decisions/`
   (`Company/` or the product's subfolder) with
   the decision, the reason and the source.
5. **Closure:** verify delivery, check applicable trial checkpoints, update canonical
   sources and affected indexes, and append one dated log line. Reusable company
   system changes also update the manual and starter kit date; keep the kit generic.
6. **Answer in chat:** write the files first, then give a full summary of the work,
   result and next steps. Listing file paths is optional. If you could not write
   the files, say so.

## Language
Reply to the CEO in <chat language>. Write every file in <file language>.
<Optional: start every reply with one short line naming the role that answered and the
model it ran on, so the CEO always knows who did the work and at what tier.
If the actual runtime model is unknown, omit the model and separator and use only
the role followed by a colon. Never infer the model from a configured role.>
<If the chat language is written right to left, add the rules in lesson 23 and put this
block at the top of the file the tool loads automatically.>

## Git
- Company repository: commit the files of the task you just did and push to branch
  `<working branch>`. Do not push to the main branch.
- Before every commit, check that no `.env`, key, token or anything under `Products/`
  is staged. If anything looks like a secret, stop and tell the CEO.
- Product repositories: work on a branch. Never commit to the main branch, merge or
  push without the CEO's approval. A "do not push" order that names a product applies
  to that product only.
- After pushing any new branch, open a pull request for it (never merge it without the
  CEO's approval).
- If a push fails, do not force it. Say so.

## Hard rules
- Ask the CEO before anything hard to undo: deleting or moving files, spending money,
  publishing, contacting anyone outside the company, changing a live product, deploys.
- Never write secrets in the Vault, in chat or in a report. Never print a `.env` file.
- Do not edit `Vault/Company-Charter.md` without the CEO's explicit approval.
- When unsure, ask; don't guess.
```

### `CLAUDE.md`

```markdown
Read `AGENTS.md` in this folder first and follow it. It applies to every AI tool working here.
```

Every product folder gets BOTH files: its own `AGENTS.md` (the real instructions, read by Codex and other tools) and the same one-line `CLAUDE.md` (read by Claude Code). Never create only one of them. For a product folder with no repository of its own, keep both files in the versioned knowledge folder and symlink them into the product folder.

For a Claude-first company, the CEO may instead choose `CLAUDE.md` as the full
company entry point and keep `AGENTS.md` as its pointer. Keep one authoritative
rule file and a working entry path for every tool; verify both read the same rules.
This company-level choice does not change the product file pair above. Do not
move or remove existing instruction files without approval.

### Role subagents (optional, for tools that support them)

Some tools, such as Claude Code, can run a role as a subagent with its own model.
This makes a role's tier real instead of a label. Create one short file per role,
for example `.claude/agents/<role>.md`:

```markdown
---
name: <role>
description: <Company> <Role>. <When the Orchestrator should hand work to it.>
model: <the model alias for this role's default tier>
---

You are the <Role> of <company>. Before anything else, read `AGENTS.md`, the files
it lists, and your role card `Vault/Agents/<Role>.md`. The role card is the source
of truth for this role; this file only binds the role to a model.
```

Keep the instructions in the role card, not in this file, so there is one source of
truth. A fresh subagent starts without the chat's history, which is what an
independent Advisor review needs. Give the Advisor's subagent no tool for starting
further agents.

To help a role with skills, end its file with a short "Skills (on demand)" list of
the installed skills it should invoke through the Skill tool when a task fits. Avoid
the `skills:` frontmatter field unless the role really needs a skill every run: it
injects the full text of each listed skill into every run and fails silently on a
wrong name. Skills add no permissions. Keep the Advisor's tool set small.

Optional: write your own short UX skill (for example `.claude/skills/<name>/SKILL.md`)
with your product UI principles and a pre-handoff checklist of fail examples, and list it
for the design and coding roles. Write it in your own words rather than installing
unvetted outside skill code, and make it defer to each product's brand file. A ready,
generic example sits in this kit: `skills/apple-ux/SKILL.md`. Copy the folder to
`.claude/skills/apple-ux/`, edit the lines marked SET BELOW, and start a new chat.
It includes a short motion section (motion only with a job, one moment per page, cheap
and interruptible, reduced-motion and hover fallbacks). Optional: Anthropic's official
`frontend-design` plugin (text-only skill) adds fresh layout and type ideas; rank it
below your UX skill and brand file, because its list of "generic AI looks" may match a
real brand.

Optional: a short story-copy skill for marketing and design roles. It gives one story
arc (scene, problem, belief, turn, the customer wins, one bold line), three lengths
(one-liner, short, page of 120-200 words) and a claims table: bold opinion is fine,
invented numbers, testimonials and names never. A generic example sits in this kit:
`skills/story-copy/SKILL.md`. Copy the folder to `.claude/skills/story-copy/`, edit the
lines marked SET BELOW, list it under the marketing and design roles, and start a new chat.

Optional: an outside skill pack for short social posts (hooks, short video scripts,
captions, calls to action). Before adding one, check the licence, read every file, copy a
fixed version into `.claude/skills/`, remove advertising, and put your own rules on top in
a short `SKILL.md`: no invented numbers or stories, platform figures count as unverified,
drafts only. (Added 2026-12-25.)

Optional, for the Claude Code desktop app when the CEO turns on mods: a calm "team pane"
that shows the agent team working as abstract motion (a floor of blocks where a working
role rises into a pillar of light, roles keeping their place,
hand-over lines, and a small label under each name with the model that role runs on, read live: the main
chat's model, the model each subagent really started on, and for idle roles the `model:`
line of its agent file). It draws only when a role starts or stops and swaps the new
drawing in unseen, so it does not blink. It is read-only and shows roles, states and models only, never
task text, files or secrets. A ready, generic copy sits in this kit:
`team-pulse/` (see its `README.md`). Copy the folder to
`~/.claude/mods/team-pulse`, list it in `env.CLAUDE_CODE_PLUGIN_DIRS` in the user settings
(back the file up first), edit the role list if yours differs, and start a new chat. There
is no model table to keep in step. Ask the CEO before changing their user settings.

### Model policy by tool (optional, when the CEO uses several tools)

If the CEO requests right-to-left replies, make every displayed prose line start
with a character in that language, including role/model lines, list labels, link
labels and table cells. Put English technical names later in the line and keep
recorded role IDs unchanged. Do not exempt the first line or depend solely on a
display hook to repair the direction.

Keep a separate approved model policy for each tool in `AI-Company/config`.
For example, Claude Code can keep Claude model tiers per role while Codex uses
one approved GPT model for every role. A role's responsibilities and independent
review rules remain the same in both tools. Do not translate a Claude tier into
another GPT model if the CEO selected one model for all Codex work.

If the CEO instead selects GPT models by role, record a role map. Set the main
chat model for its default role and the spawned-agent default for ordinary work;
bind exceptional roles with `.codex/agents/<role>.toml` files containing `name`,
`description`, `model` and `developer_instructions` pointing to the role card.
Native delegation APIs that accept an explicit model should use the same map.
Changing the role name in an existing chat does not itself change its model.
When the CEO changes selected roles for one tool, update that tool's role map,
matching role-card instructions, prepared/native bindings and current policy
pointers together. Preserve other tools, other roles and reasoning effort unless
explicitly changed. Keep historical reports attributed to their original models.
If native installation is still pending, state that limit and route new delegated
work with explicit model arguments; never claim a prepared file is runtime-loaded.

For Codex, save native project defaults in `.codex/config.toml`:

```toml
model = "<approved-gpt-model-id>"

[agents]
default_subagent_model = "<approved-gpt-model-id>"
```

Use a model available on the existing account. Preserve provider, credentials,
permissions and existing effort unless the CEO separately changes them. Project
settings load only for trusted projects; new sessions use the defaults, while an
existing session or explicit override may keep another model. Role cards should
refer to the tool-specific model policy rather than forcing one vendor everywhere.
Record the actual runtime model in reports. A single GPT model for all roles still
requires a fresh Advisor context for independent reviews. Validate the native
configuration without starting extra paid model calls solely for a settings test.

### `Vault/Operating-Manual.md` (sections to write)

1. Focused read order, large-file retrieval, short-chat handoffs, index ownership/freshness/fallback and a bounded quality checkpoint
2. How the system runs (interface, Orchestrator, task/report/decision files, memory)
3. Folder map
4. Team table (role, default tier, what it owns)
5. Models and tiers
6. Git rules
7. How to add a new agent
8. How to add a new product, its instruction files and Brand Brain
9. How to switch models or tools (including bounded trials of plugins and agent workflows)
10. Technical notes for this computer (where the AI tool's own settings live, known limits)
11. Evidence and independent strategic review (use the responsibilities, triggers,
    brief, decision gate and handoff in Part 3; no scheduled monitor)

### Product brand references and project suspension

When the owner prefers minimal product copy, apply it across roles and products:
use the fewest user-facing words that keep the screen clear. Prefer short labels,
one obvious main action and no repeated explanations or decorative text-heavy
cards. Designer checks reading load, Product Manager includes it in acceptance
criteria, and the coding owner follows it without adding unrequested explanation.
Keep necessary decision information understandable.

For each branded product agreed during setup, create one
`Vault/Products/<Product>/Brand-Brain.md` using this template. Marketing & Sales owns
message/evidence maintenance; Designer owns visual references. If those roles are
absent, agree an existing owner rather than creating extra agents. Keep detailed
facts in their canonical sources, link from `Current.md` and product instructions,
and refresh on relevant changes. Brand Brain is a maintained summary; CEO decisions
and responsible product sources control conflicts. It does not approve a claim,
redesign, commercial offer or publication.

```markdown
---
type: brand-brain
product: <Product>
owner: <message/evidence owner>
visual_owner: <visual owner>
status: maintained-reference
updated: <date>
authority_for: consolidated-brand-context-only
---

# <Product> — Brand Brain

## Brand in one minute
- Public name, purpose and audience: <facts or hypotheses, with sources>.
- Primary message: <exact selected wording + decision; otherwise draft>.
- Voice and copy rules: <tone, examples and any minimal-copy preference>.

## Product and offer boundaries
| Item | Standing | Authority / checked date |
|---|---|---|
| <capability, offer or audience> | <live/documented/proposal/paused/unknown> | <source + date> |

## Messages and claims
- Selected wording: <decision-linked wording; scope of approval>.
- Draft examples: <clearly marked internal drafts>.
- Evidence and limits: <claim, source, uncertainty; research is not product results>.
- Avoid promising: <unsupported outcomes or future capabilities>.

## Visual identity
- Existing logo/artwork, palette, fonts and design board: <source paths/links>.
- Surface-specific differences: <retain existing approved styles>.

## Unknowns and maintenance
- Open questions: <owner and source; do not invent missing facts>.
- Refresh when decisions, releases, offers, evidence or identity change.
- Verify linked authorities before creative work; no scheduled monitor is implied.
```

Keep reusable marketing files in `Marketing/<Product>/`, with one catalog and a
folder per asset/campaign containing scripts, prompts, copy, media and results.
The Vault holds decision/task/report records; link them rather than copying them.
Keep large media (for example above 50 MB) outside Git until storage is agreed;
paid storage or Git LFS usage needs approval with expected cost.

Optional free video kit: keep open-source local video and voice tools pinned in one
folder outside the repositories, owned by the marketing role. Commit only the reusable
source (scenes, generator, script lines, voice script, version pins) to
`Marketing/<Product>/video-kit/` and keep a short `Marketing/Video-Playbook.md` (flow,
checks, gotchas). Lock it to free use: no paid API keys; paid providers need a cost
estimate and CEO approval; upgrades only after technical review; no AI people; every
render is a draft until the CEO approves publication.

```markdown
# <Product> — Marketing Library

Owner: <role>. Updated: <date>. Brand reference: <Brand-Brain.md link>.
Statuses: draft / approved / published / retired. Record approval scope and actual
publication evidence; cataloging an asset grants neither approval nor publication.

| ID | Date | Type | Title | Status | Channel | Location |
|---|---|---|---|---|---|---|
| <id> | <date> | <script/image/video/copy> | <title> | draft | <channel> | <asset path/link> |

Each asset folder keeps its brief, generation prompts, source/licence notes,
versions, files and results, plus links to the relevant task/decision and claim
evidence. Mark mockups, synthetic demonstrations and unmeasured results clearly.
```

For an explicit project suspension, record the decision, affected scope and condition for resuming. Align current indexes, instructions, README, backlog, manifest and unfinished task records. Preserve completed history and files. If the task schema has no suspended status, use blocked with an explicit suspension flag, reason and date. Do not execute old next steps while suspended or automatically resume on a date. Deleting files, archiving chats, canceling services and changing external artifacts are separate actions unless explicitly included. On an explicit resumption, recheck the named scope and existing evidence/permission gates.

### Focused context and workflow references

Keep one shared Vault. Do not make independent copies of decisions or role cards
in separate role vaults. Mandatory shared rules retain critical permissions, secrets,
live/destructive-action limits, protected documents, role/model routing, review
triggers and any narrow standing exceptions. Detailed procedures can live in
`Vault/Workflows/Task-Protocol.md`, provided full-process work is explicitly
required to read it. Include task/report headers, decision records, verification,
active-trial checks, affected-index updates, log and authorized Git closure.

Use this small shape for `Vault/Context/Company.md`, each role's index and each
product's `Current.md` (fill in only relevant links):

```markdown
# <Role or product> reading index

As of: <date>. Owner: <role>. Update when <decisions or entry paths> change.
Navigation only; verify authority in the linked sources before consequential work.

- Role responsibility: <canonical role card; do not copy it here>.
- Current direction: <approved decision links with scope>.
- Active work: <canonical task links; verify status there>.
- Relevant sources: <design, technical, evidence or marketing entry points>.
- Cross-role dependencies: <sources relevant to this task, not every role's files>.
- Historical/candidate material: <clearly distinguish from current decisions>.

Missing, stale or contradictory context uses the shared fallback. A recent
report or this index cannot grant an approval. Update canonical sources first.
```

The role responsible for a change updates affected indexes in the same task;
the coordinator serializes shared changes. Keep one short as-of snapshot, not a
second task ledger. If there is no reliable index, discover relevant sources;
do not skip the context or assume unlisted constraints do not exist. Avoid a
hard read/token cap on uncertain or consequential work. Observe a small number
of normal tasks and revisit if decisions are missed or retrieval repeatedly costs
more; a scheduled monitor or separate model test is not implied.

To keep reading cheap without losing quality, add a small read-only script that
estimates tokens (characters / 4) for each role's startup reads and the largest
files, and can print any file's headings with line ranges and section sizes
(an outline). Measure first; then add a default rule that very large files
(around 8,000 tokens or more) are read by section, with whole-file reads allowed
whenever the task needs them or the reader is unsure. Start new tasks and reports
with a 3-line summary. Do not backfill old files, and never trade correctness for
token savings. Splitting or archiving large files is a separate, reviewed step.

For usage-limited subscriptions, start with short chats and focused reading.
If needed, use a read-only local-log helper to separate usage by model, main chat
versus subagents, and long-context requests. Logs are usage evidence, not plan
billing. Do not assume another company's token percentages apply here. Standard
is a sensible everyday default; use advanced within the approved tool/model policy.

Context-window changes, hook installation, connector/plugin changes and diagnostic
model calls need the applicable approval. An optional prompt-submit hook can read
local context size and inject a one-line new-chat nudge above an agreed threshold
(for example 100k); below it, emit no added instruction. A manual handoff is enough
without a hook. Do not install extra tools solely to make this kit work.

If startup size remains a problem, compare tool-reported usage with one component
changed at a time and repeat runs to catch connection variability. Some tools cap
skill-description budgets, so disabling skills may simply expand other descriptions.
Test rather than promising savings. Verify each role retains its tools and quality;
revert a failed change. New third-party token tools require a bounded trial and
independent review before adoption. Re-measure approved changes on normal work.

### Decision rights, standing approvals and housekeeping (optional)

Use these when the CEO is stopped too often or the entry file and log grow large.
Each needs the CEO's approval and, for standing approvals, an independent review first.

- **Decision rights:** write `Vault/Workflows/Decision-Rights.md` with a short CEO list
  (scope and priority, money, public posts, legal, user-data privacy and new data sharing,
  security exposure, secrets, store or phone-update releases, irreversible deletion,
  company-system changes, the main branch, suspended projects and named holds). The
  technical lead decides everything else that is technical and records each hard-to-reverse
  choice in one line (what, why, how to undo). When unsure, treat an item as the CEO's.
- **One question format:** a plain sentence, a simple example, options with their effect
  on users, money or risk, and the technical lead's suggestion first; one batch per task.
  Ask a technical CEO-list item as its effect, never as a technical choice.
- **Standing merge/deploy approval (OFF by default; switch on only with the CEO's written yes, after several reviewed releases, as a bounded test):** for one product only, a pull request
  that passed the independent audit may be merged and deployed without a per-step CEO yes
  when tests and type checks pass on the merge result and again on the main branch, one
  pull request at a time, only for named existing services, with a rollback note and a log
  line per deploy. Keep store releases, phone updates, legal and public copy, destructive
  migrations, new cloud resources, network/DNS changes, secrets and fees with the CEO, and
  keep earlier named holds. Revisit after a few deploys or two weeks, and at once if main
  breaks or a deploy is rolled back.
- **Quality gate before "resolved":** the developer records type check, tests on the merge
  result and a one-line self-check per acceptance criterion before handing work to audit,
  plus a short code self-check for the stack (effect dependencies, list keys, loading and
  error states, input validation, timeouts, no secrets or personal data in logs, no debug code).
- **Clear error messages (optional):** every error a user sees names what went wrong and what to
  do, in the fewest words ("Check the date and try again."), using the most specific fact the app
  has: the field the server named, then the known cause, and a general line only when nothing
  more is known. Each change updates its messages to match the errors the server or device can
  now return. The spec lists each failure and its words, the developer gate records "errors
  checked", and the audit fails a known cause shown as a general line.
- **Simple and surgical code (optional, from the MIT "Karpathy guidelines"; copy the idea, do
  not install the plugin):** the developer writes the minimum code that solves the task, with no
  unrequested features, one-use abstractions, unneeded settings or handling of impossible cases.
  It touches only what the task needs: no refactoring or "improving" neighbouring code, existing
  style kept, unrelated dead code mentioned and not deleted, only its own leftovers removed.
  Every changed line must trace to the task or spec. The cheap-tier junior role follows the same
  rule and hands back any job that would need more.
- **Audit finding rules:** the auditor reports a code finding only with file and line, the
  trigger and the bad outcome, after reading callers and tests; severity critical / high /
  medium / low; it fails work only on critical or high, notes the rest, and treats a clean
  audit as a valid pass. It skips common false positives (error handling or validation that a
  caller already does, well-known constants, long switch or config tables).
- **Risky plan list:** a plan sent to the technical lead names files per step and their
  order, risk per step with how to undo the high ones, the test for each acceptance
  criterion, error/empty/edge states and stages that each merge on their own.
- **Short spec interview:** for new features and new flows only, the product role asks the
  CEO at most five plain questions once, then writes the spec. UI tweaks keep their own route.
- **Short entry file:** keep reply rules and hard limits (ask-before list, fees, secrets,
  cloud limits, suspensions, protected documents, the main branch, commit-means-push) in full
  text. Move detailed procedures to plain Vault files (for example `Vault/Workflows/Rules/`)
  and give each one trigger line with its exact path ("read before any commit"), readable by
  every tool. Make a rule-by-rule old/new inventory and have a fresh-context reviewer check it.
- **Archive and log split:** a script moves old finished tasks that no open work, index,
  release list or code repository mentions into `Vault/Tasks/Archive/` (filenames unchanged,
  marked `archived: <date>`, links fixed; archiving is not closing), and moves log weeks
  before the current one into `Vault/Log/YYYY-Www.md`, rebasing their relative links. Run a
  dry run and a broken-link count before and after; report any pre-existing broken links
  instead of hiding them.

### `Vault/Company-Log.md`

```markdown
# Company Log

Short, dated history of how the company was built and what is next. One line per
meaningful change. Details live in Tasks, Reports and Decisions.

## <date>: company founded
- <what was set up>

## Next
- <open items>
```

### `.gitignore`

```
/Products/
/AI-Company-Starter-Kit/
.env
.env.*
!.env.example
*.pem
*.key
.DS_Store
Vault/.obsidian/workspace*.json
```

---

## Part 3 — Role menu

Pick what you need now; add the rest later. Each role is a card. One AI session can
play a role; independent reviews require a separate context. When the CEO approves
it and native tools support it, the Orchestrator can delegate an Advisor review to
a fresh subagent within an active order and collect the result.

If a product has a user interface, include the Designer from the start: without one,
the Developer guesses the look of every screen. An AI Designer works with text and
code (design tokens, screen specs, HTML/CSS prototypes, reviews of screenshots); it
does not produce Figma files or illustrations, so say that in its card. A sensible
default tier is `advanced`: a wrong design is expensive to fix later. If the product has a brand document, make it the source of truth: when
code and the brand document disagree, the brand document wins.

| Role | What it does | Reports to |
|---|---|---|
| Orchestrator | Turns orders into tasks, routes them, keeps the log | CEO |
| Advisor | Independently checks evidence and work; challenges team and CEO priorities; recommends build/test/defer/stop; writes orders | CEO |
| CTO | Architecture, tools, repositories, technical decisions; may also audit and close finished work (see below) | CEO |
| Product Manager | User evidence, priority recommendations, smallest useful tests, success/stop criteria, specs and backlog | Orchestrator |
| Developer | Writes and tests code on branches | Orchestrator |
| Junior Developer (optional) | Cheap-tier role for text changes, minor updates and commit/push; reviewed by the Developer or CTO | Developer |
| Designer (UX/UI and brand) | Design system, user flows, screen designs, UI review, brand consistency | Orchestrator |
| Marketing & Sales | Research, launch plans, content drafts | Orchestrator |
| Code Auditor (optional) | Audits tasks marked done and the code they changed; closes passing tasks into a `Closed/` folder | Orchestrator |
| User Tester (optional) | Plays a non-technical first-time user who knows nothing about the app; tries one everyday goal on a local or test build through the screen only and reports where they got stuck, in plain words. Give it no access to code or files, a fresh context per persona, test data only | Orchestrator |
| Outside UX Advisor (optional) | An independent senior UX consultant persona that knows nothing of the company's rules or history; reviews the one question asked through the screen, screenshots or design files and returns ranked suggestions, each marked no design / black-and-white sketch / full design. No write tools, test data only, view only on live sites | Orchestrator |
| Later: CFO, QA, Legal, Customer Support | Add when there is real work for them | — |

A small company can let the CTO write the code as well as own the architecture (the CTO
then cannot audit its own code; use the Advisor for that), and
keep the Developer card paused until there is enough work for two technical roles.
Mark the paused card `status: paused` and say in `AGENTS.md` who does that work for
now; do not delete the card. Remember that with one role writing and no second role
reviewing, the only checks left are the automated tests and the CEO's merge.
Update connected role cards and task handoffs too, so product specs and design work
go to the current coding owner while the usual role is paused.

A tech team of three works well once there is steady coding: an advanced-tier CTO who owns
architecture and also audits and closes finished work, a standard-tier Developer who writes the
code (so the author never closes their own work), and a cheap-tier Junior Developer limited to
text changes, minor updates and pushes, with its diff reviewed before the task is done. Give the
Junior an explicit limits list (no logic changes, no secrets, no live systems, never the main branch).

A Code Auditor (a separate role, or the CTO's audit duty) is worth adding once finished tasks pile up and nobody checks them.
Keep two statuses apart: the owner sets `done`; only the auditor sets `closed`, after a
written audit (records complete, commits pushed, tests pass, code reviewed) and moves the
task to `Tasks/Closed/` with a small script that also rewrites links to it. Then the top
of `Tasks/` holds only open or unaudited work. The auditor stays read-only on product
code, audits in small batches, and never closes its own work. A strong model fits this
role, but it uses the usage limit fast; keep batches small on a fixed plan.

If sprints run on a work board with Active, Resolved and Closed states, tie the auditor to
it: at sprint end the coding owner moves finished items to Resolved with a hand-off comment
(task, commits, tests, limits) and says the sprint is finished. The auditor checks each
Resolved item; a failing item goes back to Active with the findings as a comment, the coding
owner fixes it and resolves it again, and the loop repeats. The loop runs by itself: a failed
item starts the coding owner, a re-resolved item goes straight back to the auditor, with no
human in between; after three failed rounds on one item the auditor escalates to the human.
Only the auditor moves passing
items to Closed. A written task that covers several board items closes when all of them do.
Give each role only the exact board commands it needs, and keep board settings with the human.

There is no HR agent in this menu. Adding a role is rare and small, so the
Orchestrator proposes a new role when work keeps turning up that no role covers,
drafts its card, and the CEO decides.

Not a software company? Swap the product roles for what fits: Researcher, Writer,
Editor, Analyst, Operations, Customer Support. The structure stays the same.

### Trialing a new agent workflow or plugin

Before installation, record the official source and pinned version, the roles that
may use it, what data and actions it can reach, expected model/service cost, a
bounded task or time checkpoint, and conditions for disabling or removing it.
Installation may only make skills available; tell the responsible role exactly
when to invoke them during the trial. It does not make a tool permanent policy or
expand existing permissions.
Keep one canonical company memory source. Track useful results, extra usage,
duplicate records, and delays. Keep a task-linked counter in one file only (the
trial's decision note; other documents point to it, or the numbers drift apart) and have the Orchestrator
bring the decision to the CEO when the checkpoint is reached, without waiting for
a reminder; then let the CEO decide whether to keep, narrow, or remove the tool.
Preserve approval gates for spending, sensitive data, outside
contact, publishing, live systems, deployments, deletion, and Git operations.

For an instruction-only trial, a manually read copy outside automatic discovery may be enough.
Preserve the upstream text, license, immutable source revision and checksum; keep local scope
rules beside it. State whether guidance lasts for one task or a session, and retain existing
verification requirements. Do not enable hooks or telemetry merely to measure a prompt.
Count only the agreed real tasks, excluding setup. Record clock-based timing, provider-reported
usage when available, and test behavior rather than test counts. Unknown usage stays unknown.
Compare against genuinely comparable work; unmatched tasks or missing control measurements
cannot establish percentage savings. Stop at the agreed checkpoint for the owner's decision.

For a standalone design-tool probe, keep source, dependencies and runtime data outside live
repositories. Supply one locked brand/copy brief and local licensed assets, then time an initial
output and one predeclared narrow edit. Preserve before/after files, responsive screenshots,
an actual interaction check and a dependency/export assessment. Record setup friction separately.
Before requesting account login, inspect the selected coding CLI's provider and test its existing
connection without printing credentials: subscription-login status alone does not establish
whether an API-key/custom-provider connection works. Preserve the existing provider and sandbox;
resolve host permission failures through normal approval rather than disabling protections.

### Optional plugins: Compound Engineering and Superpowers

These coding-workflow plugins are optional. They both add planning and review
skills, so choose them for a real need rather than making them a setup
requirement. Follow the trial and approval rules above for each one. Their
official READMEs give installation steps for each AI tool and take precedence
if a tool's interface changes. Steps for Claude Code come first, then the Codex App.

**In Claude Code** (run from the company folder; `--scope project` enables a
plugin only for this company, not for every project on the computer):

- **Superpowers:** `claude plugin install superpowers@claude-plugins-official --scope project`
- **Compound Engineering:** `claude plugin marketplace add EveryInc/compound-engineering-plugin`,
  then `claude plugin install compound-engineering@compound-engineering-plugin --scope project`.
  To stay on a reviewed commit, note that the marketplace command accepts a branch
  or tag but not a commit hash: clone the repository to a fixed folder, check out
  the reviewed commit, and add that folder as the marketplace instead (use
  `--scope local` for both commands, because the path belongs to one computer).
- Check with `claude plugin list`, then open a new chat; plugins load at chat start.

**In the Codex App:**

1. **[Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin):**
   In Codex App, open **Plugins**, use the arrow beside **Create** to select
   **Add marketplace**, and enter `EveryInc/compound-engineering-plugin` as the
   source. Use a reviewed commit hash as the Git ref and leave sparse paths
   blank. Add the marketplace, then find **Compound Engineering**, install the
   plugin, and restart Codex. Adding the marketplace alone does not install it.
2. **[Superpowers](https://github.com/obra/superpowers):** In Codex App, open
   **Plugins**, find **Superpowers** in **Coding**, click `+`, and follow the
   prompts. Start a new chat so its skills are available there.
3. **Verify before relying on either (any tool):** Check the tool's installed-plugins
   view or its plugin list command (`claude plugin list`, `codex plugin list`); record the enabled state and
   version. Try one small, already-approved task with a relevant skill, then
   record whether it helped and how much extra time or model usage it took.
   Installation alone does not prove the workflow works. Check current fees and
   permissions; get the CEO's explicit approval, with expected cost, before
   enabling any paid service or new access.

**Optional: a heavy scan plugin kept switched off.** A plugin that is expensive to run, such as a
deep security scanner, can be installed (`--scope local`) and then set to `false` in
`enabledPlugins` in the git-ignored local settings file. Write one rule: which role may use it,
when (for example only before a public release, not per task), and that the CEO approves each run
with its expected token cost. Turn it on for the run, then off again.

After a trial, decide the plugin's scope in one written rule. A workable outcome for a
coding-workflow plugin: use it on every coding task (at minimum its "verify before saying
done" skill), never on research, short questions or management work, and state that the
company's own rules win when a skill's text disagrees.

At a plugin trial checkpoint, distinguish using a skill's review criteria from
running its full workflow. Inspect the current skill instructions for extra
agents, outside services, new artifact folders and Git or publishing actions.
If the observed benefit supports only some skills, keep those optional and
task-specific rather than adopting the whole plugin workflow. Store a verified
lesson once in the existing company memory, and set a task-linked revisit point
for costs, duplicate records and later reuse.

### Product evidence and independent challenge

Use the existing Product Manager and Advisor for this workflow; it does not require
a board or a new role. If the chosen team lacks either responsibility, have the CEO
approve who owns it before substantial work. The proposer cannot also act as the
independent reviewer in the same chat. Include these duties in the role cards and
Operating Manual section 11 during setup.

- **Product Manager:** owns the user problem, discovery evidence and outcome measures;
  recommends priorities, keeps the brief current and reports test results against
  agreed criteria. Distinguish observed evidence from assumptions; do not treat AI
  opinions, competitor features or interview counts alone as validation. Drafting
  research does not authorize contacting users or paying for research.
  If the CEO sets a simplicity motto for a product (for example "fewer features,
  very minimal UI"), record a feature check in that product's instructions and
  apply it to every proposed or requested feature, including the CEO's: the
  difference it makes, the complexity it adds, the simplest alternative and an
  add/later/no verdict. Default to no when the difference is unknown.
- **Advisor:** reports directly to the CEO, reviews accessible source evidence rather
  than trusting summaries, challenges CEO-originated priorities as well as team
  proposals, compares opportunity cost and recommends **build, test, defer or stop**.
  Use a fresh native subagent without inherited conversation, when authorized, or
  a separate chat that did not create the proposal. A different model may add
  perspective but is not a substitute for evidence or independent context.
  Disclose inaccessible sources and uncertainty. Keep reviewed files read-only;
  required task/report/log records follow standing company authorization. The
  Advisor has no veto and cannot authorize implementation.
- **Orchestrator:** assesses each full-process order and records why review is needed or not.
  If internal delegation is explicitly approved, dispatch one fresh native Advisor
  with the actual request, relevant rules and sources; wait for its result, preserve
  its verdict and material dissent, and deliver them in the original chat. The
  reviewer writes unique task/report files; the Orchestrator serializes shared-log
  and Git finalization after collection. Link evidence, review report and CEO
  decision before releasing substantial implementation. A spawn attempt alone is
  not a completed review. On unavailable or failed delegation, disclose it and
  provide a manual fallback; do not waive a required review. New services,
  user-owned chats, arbitrary messages and scheduled monitors require their own
  authorization. Further review needs concrete new findings or changed scope.
- **CEO:** makes the final decision. Record the chosen scope, owner, effort/usage
  limit and checkpoint in a decision note linked to the brief and review. Overrides
  of the Advisor's recommendation, or proceeding on weak evidence, must explicitly
  record the assumption, accepted risk, bounded effort and revisit condition. A
  general build request is not a recorded override; it does not silently waive the
  evidence/review steps, spending or other approval rules.

**Triggers:** review before multi-session feature implementation, material expansion
of product scope, a core user journey/pricing/business-model change, or a major
strategic commitment. Re-review before exceeding the agreed effort/usage budget,
materially growing scope, or continuing despite contradictory evidence. Classify
the whole feature, not individual subtasks; when uncertain, prepare the brief and
ask the CEO before substantial implementation. Reuse valid reviews for unchanged
approved scope. Routine small fixes and urgent maintenance are exempt from
market-validation review: record the narrow scope and reason and keep technical,
live-product, cost and Git approvals. Do not hide substantial additions in maintenance.

**Brief (in the existing task/report, with source links):**

1. Target user, problem and current workaround.
2. Dated evidence of need, sources and limitations, contradictory findings and assumptions.
3. Why now versus the best alternative use of effort, including doing nothing.
4. Smallest useful test, hypothesis, owner, effort/usage limit and expected cost (or unknown).
5. Observable success and stop/change thresholds, measurement method and review date/milestone.

Weak evidence normally calls for a bounded learning test. A **test** decision permits
only the agreed experiment; **defer/stop** does not release implementation. The Product
Manager reports actual results at the checkpoint, and material changes return through
independent review to the CEO before further substantial effort. Shipping features
alone is not proof of user value.

**Review assignment:** fill the placeholders and send through authorized native
delegation with accessible sources or sanitized excerpts. If that cannot run,
provide it to the CEO as a manual handoff instead. Keep review scope bounded and
use the existing approved runtime; do not claim exact costs without usage/rates.

> Act as Advisor. Read the company startup files and your role card. Independently
> review `<task>` and `<evidence brief or decision context>` against `<dated sources>`.
> The original CEO request is `<actual request>`.
> Trigger: `<reason>`. Proposed priority and alternative: `<details>`. Scope, effort/
> usage limit, expected cost and checkpoint: `<details>`. Confirm this context did not
> create the proposal; otherwise require an independent context. Challenge both team
> and CEO priorities. State what is confirmed, unverified or missing, the opportunity
> cost, and recommend build, test, defer or stop with a bounded next step and revisit
> condition. Write the assigned unique task/report records and identify this review
> context. For delegated work, return the paths and leave shared-log/Git finalization
> to the Orchestrator; for standalone reviews follow normal company record rules.
> Keep reviewed work read-only and follow company cost rules. The CEO
> decides. If the Vault is unavailable, provide report text for recording and say
> it was not saved; do not claim checks you could not perform.

---

## Part 4 — Lessons from a real setup

These cost time the first time. Build them in from the start.

1. **Memory is files, not chats.** A chat forgets. Anything that matters goes in the
   Vault, and `AGENTS.md` makes every new chat read it.
2. **Match process to risk.** Small work in a Fast lane, risky work (money, data,
   security, releases) always in the full Heavy lane; a lane never relaxes a hard rule.
3. **Review needs independence.** An agent checking its own work in the same chat
   can preserve its original blind spots. Use a fresh subagent without inherited
   conversation or a separate review chat, and check against real source evidence.
   A different model may help, but does not replace evidence. Verify that the
   delegated review actually returns; successful dispatch alone is not review.
4. **A tier is a label until the model is switched.** Many tools run a whole chat on
   one model. Say so in the manual, and switch the model yourself for big tasks.
   Where the tool supports subagents with their own model, give each role one, so
   the tier is real for delegated work.
5. **Agents often cannot see their own cost.** Reports may say "tokens unknown".
   Check real cost in the provider's own dashboard.
6. **Secrets leak through error messages.** A badly formatted `.env` can make a shell
   print the key as an error. Check the file's shape before loading it, and never run
   commands that could echo it.
7. **"Do not push" needs a scope.** Say which repository it applies to, or the agent
   will also stop saving the company's own records.
8. **Commit only your own files.** When two agents work in the same folder, a blanket
   "add everything" bundles the other one's half-finished work into your commit.
9. **Do not reorganize what works.** Existing project documents are usually fine where
   they are. Build an index and a decision list in the Vault instead of moving files.
10. **One reference per subject.** Two documents that explain the same thing drift
    apart. Keep one and delete the other.
11. **Approval means the CEO said it.** A relayed "they approved" is not approval.
    For the charter, money and live products, wait for the CEO's own words.
12. **Start small.** Add a role only when work keeps turning up that no role covers.
13. **Challenge before building.** Require a short user-evidence brief and an
    independent review for substantial bets, including the CEO's ideas. Keep final
    authority with the CEO and make overrides bounded, explicit and reviewable.
14. **Same tool, same blind spots.** When the Advisor runs on the same tool and model
    family as the agents it reviews, also get a review from a different model for
    decisions that are large or cannot be undone: deletions, payments, releases.
15. **Review the latest version.** If a document is rewritten after its review, the
    review no longer covers it. Run the review again on the version the CEO will
    actually approve, and say in the report which version was reviewed.
16. **Many open rules: use a decision sheet.** When a product has many undecided
    rules, have the Product Manager write a one-page yes/no sheet: one row per
    question, with a recommended default and one line of reasoning. Keep rules that
    are already approved unchanged, and check the sheet against them; a "default" can
    quietly reverse an earlier decision.
17. **Approve by name, not by number.** Several agents may show the CEO differently
    numbered lists at the same time. For anything structural, answer with the name
    of the thing ("split the Decisions folder: yes"), and agents should repeat back
    how they read a bare number before acting on it.
18. **Check the tool's default model after changes.** Picking a model in the tool's
    own menu can silently overwrite the default in its settings file. Look at that
    file after a session of changes, and remember that chats already open keep the
    model they started with; open a new chat.
19. **Before deleting a repository or a `.git` folder, look inside.** Check for
    commits that were never pushed, stashes, staged-only files, untracked files and
    whether the remote still exists. "It is online" is often true only for part of
    it. Extract that material to an archive outside the company folder (a git bundle
    of all branches and stashes, plus plain files), verify the archive, then delete.
20. **Trial coding plugins with a checkpoint.** Check installation fees and access,
    record whether installation actually succeeded, and test on a bounded set of
    already-approved non-live tasks. Note time, model usage, useful findings, and
    conflicts with company approval or Git rules. A plugin's own workflow and review
    do not grant approvals or replace an independent review. Decide to keep or
    remove it after the checkpoint; do not assume that a failed tool action installed it.
21. **Changing the AI tool is mostly a documentation change.** If the rules live in
    `AGENTS.md` and the Vault, a new tool only needs its own entry file, the model
    names in `AI-Company/config`, and the tool-specific parts of the manual. First
    list what does not carry over: plugins without an equivalent, the tool's own
    settings file, and how subagents are started. Leave old tasks and reports
    unchanged; they are history. Keep the old tool installed as an outside reviewer.
22. **Default to the middle tier.** Run day-to-day work, including orchestration, on
    the standard model and keep the strongest model for architecture, risky code,
    independent reviews and strategic decisions. On a fixed-fee subscription the
    strongest model uses the limit fastest; on pay-per-token it costs the most.
23. **Put reply-style rules at the top of the auto-loaded file and enforce them with a
    display hook if they matter.** A rule buried deep in a long file is easy to miss
    and gets broken again and again. For a right-to-left chat language the rule is
    simple: every paragraph, list item, bold label and table cell starts with a word in
    that language, because a line that starts with a Latin letter flips the whole line
    to left-to-right. Write the rule with wrong and right examples and a "scan every line
    start before sending" step. A hook that only checks and asks the model to rewrite
    costs tokens on every violation. A display-only hook costs none: where the tool
    offers one that can replace the text shown on screen without changing the
    transcript, have it insert an invisible right-to-left mark (U+200F) before any
    line start that is Latin, and skip code blocks, so copyable commands stay intact.
    Test it with a real message: the input field name can differ from the
    documentation (log the raw input once), the text may arrive in pieces so keep the
    code-fence state between pieces, and the correction can show about a second after
    the text first appears. Keep the written rule anyway; the hook is only a safety net.
24. **Read a long log on demand.** Use focused task/decision sources by default and
    search the log by topic. When recency or an index is uncertain, read a bounded
    tail too. Keep the "Next" section last. Essential decisions and permissions
    belong in their canonical notes and shared rules, not only in historical logs.
25. **One login, several accounts: add a guard.** When the same sign-in on the computer
    reaches more than one cloud account, subscription or project, a written rule is not
    enough, because a command without an explicit target uses whatever the default
    happens to be. Name the one allowed target in the rule file, pass it explicitly in
    every command, and add a small pre-command hook that refuses anything aimed elsewhere.
    Test the hook with one allowed and one refused command, and say in the rule file that
    it is not to be weakened without the CEO's word.
26. **A standing permission is narrow and named.** For one low-risk surface that changes
    many times a day (for example a staging page), the CEO can allow commit, push and deploy
    without asking each time. Write exactly what it covers, what it does not (other
    products, the main branch, new fees, new addresses, secrets), how the result is
    verified and logged, and that the CEO can revoke it.
27. **A new idea in the middle of a build becomes a candidate, not a plan change.** When
    the CEO brings a fresh idea, research it, write one brief with a short note for each
    role it touches, get the independent review, and list it under "candidates" in the
    backlog. The running plan stays as it is until the CEO records a decision. If the
    idea is a different business model, compare it with the current one before the
    expensive, model-specific part of the build starts, not after. Record each later
    clarification from the CEO in the same brief, so the idea has one home.
28. **Probe the real device before designing around its data.** Documentation says what
    a data source can provide; a throwaway test on a real device shows what actually
    arrives and which simple rules it breaks. Keep the probe outside every repository,
    make it read-only, and write only the shape of the data (which fields exist) into
    the company memory; a person's own values (private values) stay on their
    devices. Say in the report how narrow the test was: one person, one device, what was
    not tried.

29. **Share memory; focus the reads.** Separate role vaults multiply stale copies.
    Use compact shared rules, one role index and task-specific retrieval in one
    Vault. Preserve cross-role evidence, explicit procedure triggers and a fallback
    for missing or misleading indexes. Measure complete reading paths and watch
    normal work for missed decisions; a smaller prompt alone does not prove quality.

30. **Count what stops the CEO.** Before giving agents more authority, count from the log how
    often work waited for a CEO answer and how many audit rounds each item needed. Give
    technical decisions to the technical lead, keep a short CEO list, and start any standing
    merge/deploy approval as a bounded test with a fixed revisit date and stop triggers.
    Measure again with the same method.

31. **Move rules, do not lose them.** When the entry file is shortened, write an old/new
    inventory for every rule, keep hard limits in full text, point to each moved rule with
    its trigger and exact path, and let a fresh-context reviewer look for anything missing.
    When files move, count broken links before and after with a script, not by eye.

32. **Review the AI tool's own config yourself.** Config scanners for AI coding tools are
    mostly pattern checks over a few files, so the team can run the same checklist by
    reading them, without installing third-party code: secrets in instruction and config
    files; a deny list for clearly destructive commands (deleting home, root or the
    company memory, force-push, hard reset, `sudo`); an explicit tool list for every role,
    so a role that only writes drafts cannot send email or control the computer (the auditor gets no Edit or Write; the user tester gets no file or shell access); hooks
    that fail closed (refuse the command when their input cannot be read or they crash,
    instead of letting it through); pinned versions for tool servers. Test each change in
    a fresh session, because a running chat may keep its old settings. Expect false
    alarms, such as the zero-width joiner that some scripts (some right-to-left and Indic scripts) need.

    Example deny list (`.claude/settings.json`; adapt to your tool and test it):

    ```json
    {
      "permissions": {
        "deny": [
          "Bash(git push --force*)", "Bash(git push -f*)", "Bash(git reset --hard*)",
          "Bash(rm -rf*)", "Bash(sudo *)", "Bash(gh pr merge*)",
          "Bash(git push origin main*)", "Bash(eas submit*)", "Bash(eas update*)",
          "Read(.env*)"
        ]
      }
    }
    ```

    Deny rules match command text, so a determined or confused agent can get around them.
    The real lock is branch protection on `main` and no production keys in the working folder.
