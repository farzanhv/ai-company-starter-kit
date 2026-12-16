#!/usr/bin/env node
// UserPromptSubmit hook (one task per chat saves tokens): when the current chat's context
// is large, add a short instruction to hand the task to a fresh new session. Reads the hook JSON on stdin and the
// last assistant usage in the transcript. Writes nothing; costs no model tokens below the threshold.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const THRESHOLD = 60000; // tokens the chat has GROWN since its first reply (the fixed startup baseline is not counted); auto-compact is at 200000
let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
let tokens = 0;
try {
  const lines = readFileSync(input.transcript_path, "utf8").split("\n");
  let first = null, last = null;
  for (const line of lines) {
    if (!line.includes('"usage"')) continue;
    let e; try { e = JSON.parse(line); } catch { continue; }
    if (e.isSidechain || e.type !== "assistant") continue;
    const u = e.message?.usage;
    if (!u) continue;
    const t = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
    if (first === null) first = t;
    last = t;
  }
  tokens = first === null ? 0 : Math.max(0, last - first);
} catch { process.exit(0); }
if (tokens < THRESHOLD) process.exit(0);
const k = Math.round(tokens / 1000);
const event = input.hook_event_name === "PostToolUse" ? "PostToolUse" : "UserPromptSubmit";
if (event === "PostToolUse") { // mid-turn check: say it once per chat, so a long job hands over to a fresh session instead of stopping
  const mark = join(tmpdir(), `long-chat-${String(input.session_id || "x").replace(/[^a-zA-Z0-9-]/g, "")}`);
  if (existsSync(mark)) process.exit(0);
  try { writeFileSync(mark, "1"); } catch {}
}
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext:
  `Long-chat notice: this chat has grown by about ${k}k tokens (auto-compact at 200k). Finish the current step safely (no half-done edits or git operations), update the task file's Status/Next, then start a fresh session that continues it if your tool can; otherwise give the task path and one ready-to-paste line. Do not abandon the job.` } }));
