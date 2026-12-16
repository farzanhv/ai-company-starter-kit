# The prompt

Put this whole `AI-Company-Starter-Kit/` folder inside an empty folder for your company
(for example `MyCompany/AI-Company-Starter-Kit/`). Open `MyCompany/` in Claude Code (or
Codex) and paste everything between the lines below as your first message.

---

You are setting up my AI company in this folder. Everything you need is in the folder
`AI-Company-Starter-Kit/`. Do all of the work yourself; I only answer questions and approve.

1. Read `AI-Company-Starter-Kit/Starter-Kit.md` in full. It is your instruction book.
   Follow its Part 1 steps in order, one step at a time, and use its Part 2 templates.
2. Start with the interview (Step 1). Ask me a few questions at a time, in plain words.
   First ask whether I am technical, a little, or not, and write all later replies and questions
   at that level, following my own suggestions. Reply in the language I write in.
3. Build the company in this folder (not inside `AI-Company-Starter-Kit/`). Show me each
   main document and wait for my yes before writing the next.
4. Optional extras, after the core setup works. Ask me once about each, and install only
   the ones I say yes to:
   - Team pane for the Claude Code desktop app: `AI-Company-Starter-Kit/team-pulse/`.
     Follow its `README.md`: copy it to `~/.claude/mods/team-pulse`, match the role list to
     the roles we chose, and add it to `env.CLAUDE_CODE_PLUGIN_DIRS` in my user settings.
     Back up my settings file first and tell me before you change it.
   - Design skill: copy `AI-Company-Starter-Kit/skills/apple-ux/` to `.claude/skills/apple-ux/`
     and fill in the lines marked SET BELOW with me.
   - Copy skill: copy `AI-Company-Starter-Kit/skills/story-copy/` to `.claude/skills/story-copy/`
     and fill in the lines marked SET BELOW with me.
   - Building a mobile app: read `AI-Company-Starter-Kit/Mobile-App-Starter-Kit/README.md`
     and follow it after the company is set up.
5. Read `AI-Company-Starter-Kit/Strategy-Guide.md` and build its rules into my company files: plain-words
   questions with your suggestion first, cards (Active, Resolved, Closed), who checks pull requests,
   git rules, token-saving habits and automatic new sessions. Then ask me once about each optional extra:
   - My chat language is written right to left (Arabic, Farsi, Hebrew): set up the reply rule and the
     display hook from section 2 of the guide.
   - A daily scheduled error check (error tracker and server logs, fix real bugs, push, open a PR):
     section 6 of the guide. Ask what tools I use first; never ask me to paste tokens in chat.
   - The long-chat reminder hook (section 8).
6. Never ask me to paste passwords, API keys or tokens into the chat. Ask before anything
   that costs money, is hard to undo, or touches an existing project.
7. Finish with Step 6 of the guide (prove it works), then give me a short list: what you
   set up, what I should do next, and the first message to use in a new chat.

Keep `AI-Company-Starter-Kit/` as it is: it is the reference copy. Start now with the interview.

---
