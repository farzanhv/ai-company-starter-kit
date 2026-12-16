# 07 — Release checklist and update rules

Summary: what may ship without asking, what needs the owner's yes, and the checklist
for every release. Copy this file to `docs/Release-Checklist.md` and read it whenever
the owner says "prepare for release".

## 1. Optional standing rule (OFF by default)

This rule is **off**. Until the owner writes "standing rule on" in the instruction file,
a human merges every pull request and approves every deploy. Consider turning it on only
after several releases went well, for one app at a time. When it is on, after a CTO PASS
the Developer may:
1. Write a one-line rollback note on the card first (how to undo).
2. Merge the PR to `main`.
3. Re-run tests on `main` after the merge and write the counts on the card.
4. Deploy only to targets that already exist and are test-only (for example a staging
   backend or an internal preview channel).

## 2. Needs the owner's yes every time

- Store builds and submissions (App Store, Google Play), including TestFlight to outside testers.
- Over-the-air (OTA) updates to real users.
- Database migrations that delete or rewrite data.
- New secrets, keys, paid services or anything that costs money (say the expected cost).
- Making the repo, a page or any data public.

## 3. Over-the-air updates (Expo EAS Update)

- OTA can ship JavaScript and assets only. Native changes (new native module, permission,
  app config, SDK upgrade) need a new store build.
- Never run a plain `eas update` from a working folder. Ship only a checked bundle through
  a release script that: exports the bundle → scans it (no secrets, no debug flags, right
  channel and runtime version) → publishes that exact bundle (`--skip-bundler`).
- Label each PR in its title: say whether it needs a store build or can ship as an over-the-air
  update. If a deploy order matters, write it on the first line of the description in plain
  words (example: "1. backend migration, 2. store build, 3. OTA").

## 4. Release checklist

**Before**
- [ ] All cards for this release are `Closed` (CTO PASS).
- [ ] Tests pass on `main`; typecheck clean.
- [ ] User Tester ran the main flow on the release build; no open HIGH bugs.
- [ ] Version and build number bumped.
- [ ] Privacy: privacy policy link works; store privacy answers match what the app collects.
- [ ] Permissions: each has a short, honest reason text.
- [ ] Store listing text and screenshots match the Brand Brain and the current app.
- [ ] Rollback plan written (previous build / OTA channel to roll back to).
- [ ] Owner said yes, in chat, for this exact build.

**During**
- [ ] Build with EAS (`eas build`) from a clean `main`.
- [ ] Install the build on a real phone; open the main flow once.
- [ ] Submit (`eas submit`) only after the owner's yes.

**After**
- [ ] Record version, date and link in `docs/Current.md`.
- [ ] Watch crash reports for 48 hours; any crash → `B-` card.
- [ ] Release notes in plain words (fewest words).
