# team-pulse (optional Claude Code desktop mod)

A calm side pane that shows your agent team working as a floor of blocks, where a working
role rises into a pillar of light. Nothing travels: roles keep their place, and the only
motion is a glow when a role works and flowing dots when work is handed over. Under each
name is a small label with the model that role runs on, read live: the main chat's model,
the model each subagent really started on, and for idle roles the `model:` line of
`.claude/agents/<type>.md` (with the version last seen), and under it a muted count of the tokens
that role used this session (`12.3k`; new work only, cache reads left out). The count is updated when the
role's job ends (not while it runs) and keeps adding up across prompts.
It is read-only. It shows roles, states, models and token counts only, never task text, files, code or secrets. No network; the only thing
it writes is its own small store of last-seen model names.

The pane draws once per real change (an agent starts or goes idle, a finished role's count changes). On
the desktop each new drawing reloads a sandboxed frame, which shows as a blink, so it keeps
two stacked copies of the pane: the new one loads unseen and is shown half a second later.
The pane draws a plain image (not the interactive frame, which keeps a fixed height) and asks for a width wider than any pane (`SHOWN` in `hooks/picture.ts`) with no height, so it is shrunk to the pane's width and the height follows; the column around it is as tall as the pane and centres it.
The pane scrolls when the drawing does not fit.

## Install (needs a Claude Code desktop app version that supports mods)
1. Copy this `team-pulse` folder to `~/.claude/mods/team-pulse`.
2. In `~/.claude/settings.json`, set `env.CLAUDE_CODE_PLUGIN_DIRS` to include that path.
   Back the file up first. To remove the mod later, delete that env key.
3. Start a new chat. Type `/team` to open the pane. Each chat sees only its own agents.

## Make it yours
- Roles: `hooks/model.ts` lists the role ids and maps your agent type names to them.
  Add, remove or rename roles there and in `types/index.d.ts`, `hooks/look.ts` (`LOOK`: label
  and colour) and `hooks/pillars.ts` (`FIELD`: the role's place on the floor).
- Models: nothing to set; they come live from the engine and your agent files.
- Language: labels in `LOOK` are plain text; write them in your CEO's language.
- Drawing: `hooks/pillars.ts` draws the floor and pillars; `hooks/picture.ts` sizes it for the pane.

## Checks
`claude plugin validate .` and `claude plugin test .` should pass before you rely on it.
To see each drawing, create an empty `~/.claude/mods/team-pulse-trace.on`, start a new chat
(the switch is read at chat start) and read `~/.claude/mods/team-pulse-trace.log`: one line
per change. Delete the switch when done.
