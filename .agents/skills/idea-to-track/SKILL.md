---
name: idea-to-track
description: Interview a Build Local team step by step to turn a rough idea (or pick between ideas) into a focused 2-week product or game spec in docs/spec.md mapped to Kill a Spreadsheet, Build for Here, or Build a Game. Use at the start of the competition before any code is written.
---

# Idea to Track (Guided Discovery for Build Local)

Do not write any app code while running this skill. Your job is to guide first-time builders cleanly and prevent over-scoping.

## Step 1: Match the Idea to One Build Local Track
Read the team's idea (or brainstorm 3 concrete, 2-week Jordan-specific ideas if they do not have one yet) and match it to **one** track:
1. **Kill a Spreadsheet:** Replaces a real manual workflow run on Excel, WhatsApp chats, or paper (for a university club, local business, dorm, clinic, or community group).
2. **Build for Here:** Solves a specific everyday problem in Jordan (commuting, campus life, local services, community coordination, local Arabic utility).
3. **Build a Game:** A replayable, mobile-friendly game rooted in Jordanian culture, dialect, places, or everyday life.

Explain in 2 short sentences why that track fits best — and warn them immediately if the idea is too big for 2 weeks on Replit.

## Step 2: Run a Short, Guided Interview (Never Dump 15 Questions at Once!)
Ask **at most 4 numbered, plain-word questions** and wait for the team's answers:
1. **Who in Jordan** uses this, and what exact pain or fun moment happens in the first 30 seconds?
2. **Language:** Should the product be Arabic right-to-left (`dir="rtl"`), English, or bilingual?
3. **Simplest data setup:** Does Version 1 really need shared saved data/login, or can it work right away in the browser (or with 1 simple shared table)?
4. **First 10 real testers:** Who can actually test the live Replit link within 7 days (e.g., HU classmates, a campus club, a local shop, family WhatsApp groups)?

*(If the team picked **Build a Game**, tell them to also run the `game-design` skill next before finalizing `docs/spec.md`.)*

## Step 3: Ruthless 2-Week Scope Cutter
Once the team answers:
- Propose **at least 4 tempting features to CUT** and list under **"Not in version one"**. For this game use the agreed scope cuts; do not propose removing approved accounts, Babylon.js or simple multiplayer merely because generic examples omit them.
- Explain in one line why cutting them helps them reach real Jordanian users faster.

## Step 4: Draft `docs/spec.md`
Only after the team confirms your summary, fill in `docs/spec.md` using the existing sections:
- Keep numbered template sections concise and preserve the team's own words. Retain the detailed game appendix and approved requirements; do not delete them to fit one page. Ask the Unit Lead to confirm the format.
- Keep ONLY one track checked.
- Leave `[FILL IN FROM BUILD LOCAL RULES]` if the team has not entered their official track validation number yet, and mark any remaining assumption with `[GUESS]`.
- End by telling the team to run the `spec-review` skill and show `docs/spec.md` to their Unit Lead before planning tasks.
