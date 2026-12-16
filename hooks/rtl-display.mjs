#!/usr/bin/env node
// MessageDisplay hook: make right-to-left replies (Arabic, Farsi, Hebrew...) render correctly without
// spending model tokens. Display-only: the transcript and what the AI sees keep the original text.
// For every line whose visible text starts with a Latin letter, digit or inline code, it inserts an
// invisible right-to-left mark (U+200F) at that position, so the line is not flipped to left-to-right.
// Code fences are left alone, so copyable commands stay intact. The fix shows about a second after
// the text first streams in. Chunk state (open code fence, mid-line start) is kept in a small temp
// file per session because the text streams in pieces.
// Switch: the file `rtl-mode` next to this script holds `rtl` (fix on) or `off` (no change).
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let mode = "rtl";
try { mode = readFileSync(new URL("./rtl-mode", import.meta.url), "utf8").trim().toLowerCase(); } catch { /* default rtl */ }
if (mode === "off") process.exit(0);

const RLM = "‏";
const RTL_SCRIPT = /[\u0590-\u06FF]/; // Hebrew and Arabic-script letters

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
const text = typeof input.delta === "string" ? input.delta : typeof input.message_text === "string" ? input.message_text : "";
if (!text) process.exit(0);

const stateFile = join(tmpdir(), `claude-rtl-${String(input.session_id || "x").replace(/[^\w-]/g, "")}.json`);
let state = { inFence: false, midLine: false, rtl: false };
try { state = { ...state, ...JSON.parse(readFileSync(stateFile, "utf8")) }; } catch { /* first chunk */ }

if (RTL_SCRIPT.test(text)) state.rtl = true;

// Index of the first visible character after list, heading, quote, bold and bracket marks.
function visibleIndex(line) {
  let i = 0;
  const re = /^(?:\s+|[-*+>]\s+|#{1,6}\s+|\d+[.)]\s+|\*\*|__|\*|_|~~|[«»"'“”‘’(\[])/;
  for (let guard = 0; guard < 12; guard++) {
    const m = re.exec(line.slice(i));
    if (!m || m[0].length === 0) break;
    i += m[0].length;
  }
  return i;
}

function fixLine(line) {
  if (!line.trim() || line.includes(RLM)) return line;
  if (/^\s*\|/.test(line)) {
    if (/^\s*\|?[\s:|-]+\|?\s*$/.test(line)) return line; // table separator row
    return line.split("|").map((part, idx, arr) => {
      if (idx === 0 || idx === arr.length - 1) return part;
      const v = visibleIndex(part);
      return v < part.length && /[A-Za-z0-9`]/.test(part[v]) ? part.slice(0, v) + RLM + part.slice(v) : part;
    }).join("|");
  }
  const v = visibleIndex(line);
  if (v < line.length && /[A-Za-z0-9`]/.test(line[v])) return line.slice(0, v) + RLM + line.slice(v);
  return line;
}

let out = text;
if (state.rtl) {
  const parts = text.split("\n");
  out = parts.map((line, idx) => {
    if (/^\s*```/.test(line)) { state.inFence = !state.inFence; return line; }
    if (state.inFence) return line;
    if (idx === 0 && state.midLine) return line; // continuation of a line from the previous chunk
    return fixLine(line);
  }).join("\n");
}
state.midLine = !text.endsWith("\n");

if (input.stop_reason === "end_turn" || input.final === true) {
  try { unlinkSync(stateFile); } catch { /* none */ }
} else {
  try { writeFileSync(stateFile, JSON.stringify(state)); } catch { /* ignore */ }
}

if (out !== text) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "MessageDisplay", displayContent: out },
  }));
}
