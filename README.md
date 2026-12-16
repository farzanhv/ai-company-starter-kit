# AI Company Starter Kit

![AI Company Starter Kit: you, the team, cards from Active to Closed, and the main habits](images/preview.png)

Everything needed to set up a small company of AI agents for one person, in one folder.

**What this is:** a way to organise your work with several AI roles (coordinator, product manager, designer,
developer, CTO reviewer and more) that share one memory of plain files. **What it is not:** a fully automatic
company, and not a replacement for a real team or your DevOps tools. You stay the decision maker.

1. Make an empty folder for your company and download this repository inside it, named exactly `AI-Company-Starter-Kit`:

   ```bash
   git clone https://github.com/farzanhv/ai-company-starter-kit AI-Company-Starter-Kit
   ```

   (or use the green Code button, then Download ZIP, and rename the folder).
2. Open your company folder in Claude Code. (Codex can read the same rules, but the hooks, team pane and mobile kit are built for Claude Code and are untested on Codex.)
3. Paste the message in `PROMPT.md`. The AI does the rest; you answer and approve.

| File | What it is |
|---|---|
| `PROMPT.md` | The one message to paste |
| `Starter-Kit.md` | The full guide the AI follows |
| `team-pulse/` | Optional team pane for the Claude Code desktop app |
| `skills/` | Optional example skills: design (`apple-ux`) and copy (`story-copy`) |
| `Mobile-App-Starter-Kit/` | Optional kit for building a mobile app |
| `Strategy-Guide.md` | Plain-words guide for the owner: how decisions are asked, cards (Active, Resolved, Closed), who checks pull requests, git basics, the daily error check, tools, and saving tokens |
| `hooks/` | Optional helpers: right-to-left display for Arabic/Farsi/Hebrew replies, and a long-chat reminder that saves tokens |

## Honest limits and safety

- **Maturity.** It comes from one real setup used daily by one small team. It is not proven at large scale.
  Start with a small team of five roles and three real, low-risk tasks, then measure mistakes, rework, time and cost.
- **Rules in text are not security.** "The AI must not deploy" is only an instruction. Real limits come from the
  tool: permission settings and deny lists, a tool list per role, hooks that refuse risky commands, and git or
  cloud settings that stop a push to `main` or a deploy. Set those up and test them (see `Starter-Kit.md`, lesson 32).
- **No production access at first.** Do not give agents your live database, user data, payments or deploys.
  Give read-only access to logs. Let them open pull requests; a human merges and releases.
- **Secrets.** Keep keys in a `.env` file that git ignores (`.gitignore` is included, but it is only a basic net).
  Never paste a key into a chat or a Vault file. Check each commit before you push.
- **Extra helpers are optional and approximate.** The long-chat reminder estimates chat size from recorded
  tokens; it is a nudge, not an exact measure, and it can repeat. The daily error check needs your computer to be
  on (desktop scheduling) unless you use a cloud schedule.
- **Cost.** Many roles and subagents use more model quota. Use the cheapest tier that does the job
  (`Strategy-Guide.md`, section 7b), short chats and focused reading. A budget written in a rule file is only a
  request: set a real spending cap in your AI provider's account, and check your real usage there.
- **Your stack, not ours.** `Mobile-App-Starter-Kit/` assumes Expo and GitHub as defaults. If you already use another
  stack, board or pipeline (for example Jira or Azure DevOps), keep it and adapt the kit to it; do not switch your tools for the kit.
- **The standing merge/deploy rule is off.** `Mobile-App-Starter-Kit/07-Release.md` has an optional rule that lets the AI
  merge and deploy to test targets. Leave it off until several releases went well; a human merges until then.
- **Private remote for auto-push.** If the AI pushes your company files automatically, the remote must be private.
  The Vault holds your plans and decisions; check visibility before the first push.
- **Unattended and scheduled runs can be tricked.** Logs, web pages and error text can contain instructions written
  by strangers. Tell the AI to treat them as data, open Draft PRs only and stop after a fixed number of fixes.
- **Version-specific features.** Some helpers (display hook, team pane mod, automatic new sessions, scheduled tasks)
  need features your version of the tool may not have. The written rules still work without them.
- **Loops spend quota.** The auditor and developer loop runs by itself until the card passes or three rounds fail;
  watch your usage.
- **The model provider sees what the AI reads.** Everything in your Vault and code can be sent to the provider.
  Do not store customers' personal data there.
- **Not checked by a security audit.** Review the files before you trust them, especially `hooks/` and any script
  you let the AI run.

License: MIT (`LICENSE`). Tools and model names change over time; check them against your own setup.
