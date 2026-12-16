---
name: apple-ux
description: Use when designing, building or reviewing any product screen, flow, component, state or UI copy, or when asked to make a UI simpler, cleaner, more polished or "Apple-like".
---

<!--
Shareable template. To install: copy this folder to `.claude/skills/apple-ux/` in your
project (Claude Code) or to your tool's skills folder, then start a new chat.
Edit the two places marked SET BELOW, and list the skill under your design and coding
roles ("Skills (on demand)"). Written in our own words from public Apple Human Interface
Guidelines ideas; it contains no third-party skill code.
-->

# Apple-inspired UX

## Overview
Apple-quality means the interface disappears: one clear purpose per screen, obvious next
step, instant feedback, nothing to read twice. It is a way of behaving, not a look.

**Order of authority (highest first):** the owner's decision → the product's brand file
and design tokens (SET BELOW: path to your brand/design file, for example
`docs/brand.md`) → the product's own feature rules → this skill. This skill never changes
brand colors, fonts, logos or copy rules. "Apple-like" never means SF Pro, `#007AFF`,
iOS-only patterns on Android or a light theme the brand does not define.
If you also install Anthropic's official `frontend-design` plugin, rank it below this
skill and use it for fresh layout and type ideas inside the brand. Its list of "generic
AI looks" never overrides your brand file.

**Standing copy rule (SET BELOW: keep, edit or delete):** fewest words that stay clear,
minimal pages, short labels, one main action.

## Principles
1. **Clarity:** one purpose and one primary action per screen. Labels say exactly what
   happens ("Share with family", not "Submit").
2. **Deference:** content first. Chrome, cards, borders and explanations step back.
   A card that only explains belongs nowhere or in help text the product already has.
3. **Depth:** hierarchy through size, weight, spacing and sheets, not through extra boxes.
   Secondary actions go in a sheet, menu or text button.
4. **Smart defaults over settings:** pick the best value and fix it. Every toggle is a
   question to the user; do not add one, and flag an existing one under **Open questions**
   instead of removing it yourself.
5. **Progressive disclosure:** show what most users need now; the rest one tap away.
6. **Immediate feedback:** respond within 100 ms (pressed state, haptic on native,
   spinner + short status for waits over 1 s, success and failure states).
7. **Forgiveness:** prefer Undo over confirm dialogs; confirm only what cannot be undone
   (money, permanent loss) and say the consequence on the button ("Delete reminder").
8. **Consistency:** reuse the product's tokens and components; same action, same place,
   same word everywhere. Follow each platform's native conventions (iOS sheets and swipe;
   Android back and snackbar) inside one shared layout.
9. **Accessible by default:** touch targets ≥ 44 pt iOS / 48 dp Android / 44×44 CSS px
   web; WCAG AA contrast: 4.5:1 body text, 3:1 large text, icons, borders and focus rings
   (white text on a bright yellow, light green, orange or pastel accent usually fails; dark text passes);
   screen-reader labels and roles; Dynamic Type / font scaling; respect Reduce Motion.
10. **Generous space:** a 4/8-pt spacing scale, clear alignment, short line lengths.

## Simplify, never expand
Simplifying a screen is not permission to add features. Removing clutter is in scope;
a new setting, mode, help sheet, onboarding step, notification or gesture-only action
is a new feature: apply the product's feature rules (if it has any) and list it under
**Open questions** for the product owner instead of adding it. Removing or hiding an
existing feature, setting or flow is also scope: list it under Open questions. Only
presentational clutter (duplicate text, decorative cards, extra borders) may be removed
directly.

## Motion
Motion explains a change; it is never decoration. Before adding any, name its job in a
few words ("shows where the sheet came from", "confirms the save") and ask how often the
person will see it: what they see many times a day gets little or none. No job, no motion.
1. **One moment per page:** at most one sequence that plays on its own (for example the
   hero on first load). Sections do not each fade or slide in; cards do not each lift.
2. **Answer the person:** taps, opens, expands and confirmations respond at once and
   start from the element that was touched.
3. **Short and calm:** small changes 150–250 ms, sheets and page changes up to 400 ms.
   A one-time brand moment (splash, hero) follows the design file's timing.
   Entrances start fast and settle (ease-out); exits are quicker than entrances. No
   bounce or overshoot unless the brand defines it.
4. **Cheap to draw:** animate only `transform` and `opacity`, never `width`, `height`,
   `top`/`left` or `margin` (move with `translate`). Nothing grows from zero; start near full size (about 0.95) with a fade.
5. **Interruptible:** a new tap reverses or cancels motion mid-way; input is never
   blocked while it plays.
6. **Simplest tool:** CSS transitions first, then the platform's built-in animation. A
   new motion library is a new dependency: Open questions for your technical owner.
7. **Ships with its fallbacks:** under Reduce Motion / `prefers-reduced-motion`, movement
   becomes a quick fade or nothing. Hover effects only where the device can hover, and
   each one has a matching keyboard focus state.
8. **Own assets only:** no hot-linked video, image or font; media lives in the product repo.

## Pre-handoff checklist (fail → fix)
| Check | Fail example → fix |
|---|---|
| One primary action | Two filled buttons → keep one filled, make the other text or move it |
| Fewest words | Title + subtitle saying the same thing → one short title |
| No explaining cards | 4-sentence "how it works" card → remove; link existing help only |
| Defaults, not options | 9 toggles → add none; flag the ones that look unneeded |
| Feedback | Nothing changes for 4 s while syncing → status + spinner, then result |
| Forgiving | Instant delete with no way back → Undo toast/snackbar |
| Touch targets | 20 px checkbox or tiny text link → whole row tappable, ≥ 44 pt / 48 dp |
| States | Only the happy path → empty, loading, error, offline, long text, first run |
| Brand | Hard-coded `#007AFF` or a new font → product tokens from the brand file |
| Accessibility | Light text on a bright accent → contrast checked; labels and roles set |
| Scope | New feature slipped in while "cleaning up" → move to Open questions |
| Motion has a job | Every section fades up on scroll → keep one hero moment, remove the rest |
| Motion is quick and cheap | 800 ms `height` animation → ≤ 250 ms `transform` + `opacity` |
| Motion fallbacks | Slide still runs with Reduce Motion on, or a hover lift on touch → fade or none; hover only where it exists, plus focus |

## Stack notes
Keep the block that matches your stack; delete the rest.
- **React Native:** `Pressable` with a pressed style and a real minimum size (`hitSlop`
  does not reach past the parent's bounds); `accessibilityRole`, `accessibilityLabel`,
  `accessibilityState`; keep `allowFontScaling` on (default), cap with
  `maxFontSizeMultiplier`; native haptics only where already in the project; honor
  `AccessibilityInfo.isReduceMotionEnabled`; `Animated` with `useNativeDriver: true`
  (Reanimated only if the project already has it).
- **Web (Next.js, React, plain HTML):** semantic HTML first (`button`, `label`), visible
  focus ring, `prefers-reduced-motion`, `@media (hover: hover)` for hover effects, no
  layout shift on load, mobile-first.
- Tokens come from the product's theme or CSS variables; never inline new hex values.

## Output
Design deliverables use one format: **product · screen or flow · goal · the design
(tokens, layout, states) · open questions**, marked DRAFT. Developers and reviewers
report each failed checklist row with its fix.
