# 00 — Start here (for a non-technical owner)

Summary: you do not need to code. You answer questions and approve designs; Claude does
the technical work and explains each step in plain words. This page lists what you need
and the one message to paste into Claude Code.

## 1. What you need (one time)

| Thing | Why | Cost |
|---|---|---|
| A Mac or Windows computer | Claude works on your files here | — |
| Claude subscription + the Claude desktop app (Code tab) | Your AI team | Paid plan |
| A GitHub account (github.com) | Stores the app code and the task board (cards) | Free |
| Your phone with the free **Expo Go** app | See your app on your phone while it is being built | Free |
| Apple Developer account (iOS) / Google Play Console (Android) | Only later, to publish in the stores | About $99/year (Apple), $25 once (Google) |

## 2. Code starting point (the "starter kit" for code)

No third-party starter kit is needed. Claude starts the app from the **official Expo
template** (`npx create-expo-app@latest`): React Native + TypeScript + Expo Router,
light and dark mode, tabs. It is free, maintained by Expo and updated with every Expo
release. Claude adds everything else step by step, from the cards.

## 3. Steps

1. Make an empty folder, for example `Documents/MyApp`, and put this kit folder inside it.
2. Open the Claude desktop app → Code tab → choose that folder.
3. Paste the message from section 4 (or 5, if you already have an AI company).
4. Answer Claude's questions in your own words. "You decide" is a fine answer.
5. When Claude shows a design board link, open it, look at the screens and leave comments.
   Say "OK" when you like it. Only then does Claude build.
6. Work one task per chat. A good message is short: "Next card", "Show me the app on my
   phone", or "PM: I want users to share a reminder".

## 4. The message to paste (new project)

```
I am not technical. Please be my AI app team and explain every step in plain, short words.

1. Read every file in the folder "Mobile-App-Starter-Kit", starting with README.md and
   00-Start-Here.md. Follow "Setup steps for Claude" in README.md.
2. Interview me first with the questions in README.md, one batch, each with a simple
   example. Do not write code before I answer.
3. Check what my computer needs (Node.js, Git, GitHub sign-in, Expo). Tell me what you
   want to install and why, then install it yourself after I say yes. If I must click
   something myself (like signing in to GitHub), tell me exactly what to click.
4. Start the app from the official Expo template (npx create-expo-app@latest). No other
   starter kit.
5. Design the screens on a design board first and send me the link. Build only after I say OK.
6. Put the work on a GitHub Projects board as cards (GitHub Issues), as the kit says.
   Keep the repo private.
7. Show me the app on my phone with Expo Go as soon as there is something to see.
8. Never spend money, publish anything or delete anything without my yes. Never show me
   or save passwords or keys in chat.
9. At the end of each step tell me: what is done, what I should look at, and the next step.
```

## 5. The message to paste (you already have an AI company from the AI Company Starter Kit)

```
I am not technical. We already have our AI company Vault. Read every file in the folder
"Mobile-App-Starter-Kit", starting with README.md and 00-Start-Here.md. Run only
"Add-on setup for an existing company": keep our existing rules and roles, add only what
is missing for this app, and show me the list of changes before you write them.
Then continue with steps 3 to 9 of section 4 in 00-Start-Here.md.
```

## 6. Words you will hear (plain meaning)

| Word | Meaning |
|---|---|
| Repo | The folder of app code saved on GitHub |
| Card / Issue | One task on the board |
| Design board | A page with pictures of every screen, before any code |
| Brand Brain | One page with the app's colors, words and tone |
| PR (pull request) | A finished change waiting for review before it joins the app |
| Expo Go | The phone app that shows your app while it is being built |
| Build / TestFlight | A real installable version of your app for testing or the store |
| OTA update | A small update sent to users' phones without a new store version |
