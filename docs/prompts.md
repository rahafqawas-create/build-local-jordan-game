# Guided Replit Prompts — Day 1 to Submission (IT ZONE PLUS)

Follow these prompts **in order**. Copy and paste one prompt at a time into **Replit Agent**.

> **Four Rules That Save Replit Credits & Prevent Bugs:**
> 1. **Check the Mode Badge before sending:** Use **Plan Mode** whenever a prompt says `[PLAN MODE]` (Agent talks and plans without editing code). Switch to **Build Mode** only for `[BUILD MODE]` prompts.
> 2. **Start a fresh Agent chat for each new task** in Phase 3. Long chats forget earlier rules and cost more credits. Your spec, plan, and review log stay safely inside `docs/`.
> 3. **Never type "do everything" or "continue".** Always build one single task, test it for 30 seconds in Preview, and keep your working Replit Checkpoint.
> 4. **Stuck after 2 broken fixes?** Stop prompting! Use **Prompt 5E** and roll back to your last working Replit Checkpoint.

---

## Phase 0: Verify Your Replit Setup (2 Minutes — Day 1)

### Prompt 0 — Confirm Replit Sees Your Kit `[PLAN MODE]`
```text
Read replit.md, AGENTS.md, and list the skills you see in .agents/skills/.
Do not edit any files yet.
In 4 short bullets, confirm you understand our Build Local workflow (Plan -> 1 tiny task -> Test -> Review) and tell us what our very first step is.
```

---

## Phase 1: Guided Idea Planning & Filling `docs/spec.md` (Days 1–2)

Pick **Prompt 1A** if your team already has 1–3 rough ideas, or **Prompt 1B** if you still need help picking a strong Jordan-focused idea.

### Prompt 1A — Turn Your Idea Into `docs/spec.md` (Guided Interview) `[PLAN MODE]`
```text
Use the idea-to-track skill. Do not write any code yet.

Our team is participating in Build Local (Jordan) as part of IT ZONE PLUS (Hashemite University).
Here is our rough idea (or ideas we are choosing between):
[WRITE 2-4 SENTENCES ABOUT YOUR IDEA HERE — IT CAN BE ROUGH!]

Guide us step by step to fill docs/spec.md:
1. First, tell us which Build Local track fits best (Kill a Spreadsheet, Build for Here, or Build a Game) and why.
2. Ask us at most 4 simple questions right now (one clear numbered list) about who in Jordan uses this, the exact first screen or game loop, whether it needs saved shared data, and how we can test it with real people in 1 week.
3. Wait for our answers before writing anything into docs/spec.md.
```

### Prompt 1B — Brainstorm a Realistic 2-Week Idea First `[PLAN MODE]`
```text
Use the idea-to-track skill. Do not write any code yet.

Our team wants to enter the [Kill a Spreadsheet / Build for Here / Build a Game] track in Build Local (Jordan).
We are Hashemite University IT students with 2 weeks on Replit and we want something simple, genuinely useful or fun in Jordan, and easy to validate with real people in 1 week.

Suggest 3 concrete, small-scope ideas tailored to Jordan or university life. For each idea, state:
- Who uses it
- The 1-screen core action or game loop
- Who our first 10 real testers would be
Wait for us to pick one before drafting docs/spec.md.
```

### Prompt 1C — ONLY for Track 3 ("Build a Game"): Design the Core Loop `[PLAN MODE]`
*(Skip this prompt if you are NOT building a game.)*
```text
Use the game-design skill together with our answers above. Do not write any code yet.
Plan mobile-first, first-person exploration of compact Downtown Amman from the Roman Theater. Support Babylon.js, accounts, simple real-time multiplayer, simultaneous touch and desktop keyboard/mouse.
Describe the replayable Souq Al-Sukar memory challenge across three fixed stores with six target products varying between rounds, and the Hashem visit, then return to free exploration. Keep exact stores, product pool/distribution, timing, scoring and rewards pending until approved. Avoid fixed whole-game timers, forced restarts and score sharing. Flag open decisions and feasibility risks.
Wait for our approval before updating docs/spec.md.
```

### Prompt 1D — Draft `docs/spec.md` From Our Answers `[BUILD MODE]`
*(Run this only after you answered Agent's questions in 1A/1B/1C.)*
```text
Now write our finalized answers into docs/spec.md using the template already in docs/spec.md.
Rules:
- Keep numbered Sections 0–7 concise, use our plain words and preserve the detailed approved game appendix. Confirm format with the Unit Lead; do not delete agreed requirements to meet a page limit.
- Keep ONLY our selected Build Local track checked.
- List at least 4 tempting features under "Not in version one".
- Mark anything still uncertain with [GUESS] so we can fix it.
Do not edit any code files yet.
```

### Prompt 1E — Audit & Lock `docs/spec.md` `[PLAN MODE]`
```text
Use the spec-review skill on docs/spec.md. Do not write any code yet.
Check every section as OK or MISSING, flag any hidden scope creep for a 2-week beginner build, and ask us the 3 sharpest questions that would remove any remaining [GUESS] marks.
Wait for our answers.
```
*(After answering, tell Agent: `"Update docs/spec.md with our answers and confirm there are zero [GUESS] marks or ... lines left. Do not write code yet."`)*

> **STOP — UNIT LEAD GATE 1:** Show your finished `docs/spec.md` to your Competitions Unit Lead for a 3-minute check before moving to Phase 2!

---

## Phase 2: Guided Filling of `docs/plan.md` (Day 3)

### Prompt 2A — Draft Our 3-Milestone Micro-Task Plan `[PLAN MODE]`
```text
Use the sprint-plan skill. Read replit.md, AGENTS.md, and docs/spec.md.
Do not write any code yet.

Propose our complete docs/plan.md broken into 3 clear milestones:
- Milestone 1: Working Core Skeleton (the #1 screen or game loop working end-to-end)
- Milestone 2: Real Usage, Mobile/Arabic Polish & Live Replit Publish
- Milestone 3: User Feedback Fixes, Ship Check & 2-Minute Demo Video

Rules for every task:
- One small visible change testable in Replit Preview in 1-2 minutes.
- Include a short "(Test: ...)" note on every task so any team member knows how to check it.
- Do not include anything listed under "Not in version one".
- Use the already approved Babylon.js + HTML/CSS/JS, Node.js/Express, Socket.IO and Replit PostgreSQL stack. Explain how it fits in 2 sentences and identify unresolved architecture/hosting details. No React, Next.js or other new dependencies without approval.

Show us the draft plan first and wait for our approval before editing docs/plan.md.
```

### Prompt 2B — Save `docs/plan.md` After Reviewing `[BUILD MODE]`
```text
The plan looks good [OR: please change these items first: ...].
Write this approved plan into docs/plan.md now. Do not write any app code yet.
```

> **STOP — UNIT LEAD GATE 2:** Show `docs/plan.md` to your Unit Lead. Once approved, start Phase 3!

---

## Phase 3: Develop in Small Steps (Days 4–12)

> **Important:** Start a **fresh Replit Agent chat** for each new task. Always use **Prompt 3A** for one task at a time!

### Prompt 3A — Build Exactly One Small Task `[BUILD MODE]`
```text
Use the one-task skill.
Read replit.md, AGENTS.md, docs/spec.md, and docs/plan.md.
Build ONLY the next unticked task in docs/plan.md (Task [NUMBER]).

Before editing any file, tell us in 1 sentence which files you will change and why.
Use game-development for gameplay/3D/multiplayer tasks and game-design for mechanics. Use design, responsive, frontend and rtl for relevant UI tasks; preserve simultaneous landscape gameplay and fixed controls. Load only relevant skills.
When done:
1. Report actual results. Tick only that task in docs/plan.md after all required checks pass. Leave it unchecked if Ready to Test or blocked.
2. Tell us what changed in 2 plain sentences.
3. Give us a 30-second test checklist (exact clicks/taps in Replit Preview at laptop and phone width).
4. Stop and do NOT start the next task.
```

### Prompt 3B — Make It Look Designed & Polish Arabic/RTL (Milestone 2) `[BUILD MODE]`
*(Use this when a task specifically focuses on visual polish, mobile layout, or Arabic text.)*
```text
Use the design, copy, responsive, and rtl skills on our current screens.
Read docs/spec.md first so you match our chosen tone and words.
Keep all colors and fonts in CSS variables, make sure phone width (360px-390px) has zero horizontal scroll, and check that Arabic text, numbers, and icons align properly right-to-left.
Do not add any new features or anything under "Not in version one".
When done, list what changed and what widths we should check in Replit Preview.
```

---

## Phase 4: Continuous Review & Improve Loop (Every 2–3 Tasks & Daily!)

Run this loop **after every 2–3 completed tasks**, at the end of every coding day, and after every user-testing session.

### Prompt 4A — Structured Review (No Code Edits Yet!) `[PLAN MODE]`
```text
Use the review-and-improve skill. Do not edit any code yet.

Read docs/spec.md, docs/plan.md, docs/review-log.md, and inspect our current app files.
Help us review what we have built so far:
1. Check whether the app matches docs/spec.md (and flag if anything from "Not in version one" sneaked in).
2. Give us a quick 5-point inspection checklist to click through in Replit Preview (happy path, empty/error states, phone width 390px, Arabic/copy clarity, speed).
3. Ask us what felt confusing, ugly, or broken when we tested it.
Wait for our notes before updating docs/review-log.md.
```

### Prompt 4B — Log Findings & Queue ONLY the Top 1–3 Improvements `[BUILD MODE]`
*(Run after you tested Preview and typed your honest observations from 4A.)*
```text
Here is what we noticed while testing:
- Worked well: [...]
- Broken or buggy: [...]
- Confusing or could be much better: [...]

Using the review-and-improve skill:
1. Record this review cycle in docs/review-log.md sorted into: Must Fix Now (Broken), Improve Next (High Impact), and Park for Later (Ignore before Jan 11).
2. Add ONLY the Must Fix items and at most 2-3 highest-impact improvements as tiny, 1-minute checkable tasks in docs/plan.md.
3. Do not edit code yet — we will build those tasks one by one with one-task.
```

---

## Phase 5: Rescue Prompts (Errors, Scope Creep & Replit Rollback)

### Prompt 5A — Something Broke (Fix Without Burning Credits) `[PLAN MODE → BUILD MODE]`
```text
Use the debug skill.
Here is what broke: [DESCRIBE WHAT YOU CLICKED AND WHAT HAPPENED]
Here is the exact error from Replit Console or browser DevTools:
[PASTE THE ERROR TEXT]

First: explain the root cause in 1 plain sentence BEFORE changing any code.
Then make ONE focused fix and give us the exact steps to verify it is fixed.
Remember our 2-strike rule: if it still fails after 2 tries, stop so we can roll back cleanly.
```

### Prompt 5B — Agent Added Something Not in the Spec `[BUILD MODE]`
```text
Remove [FEATURE NAME]. It is listed under "Not in version one" in docs/spec.md (Rule 5 in AGENTS.md). Keep everything else untouched.
```

### Prompt 5C — Understand What Was Built (Great for Learning & Demo Q&A) `[PLAN MODE]`
```text
Use the explain skill. Walk us through how our app works right now in plain words, which files matter most, and what would break if each file were deleted. End with 1 quick question to test our understanding.
```

### Prompt 5D — Replit Credit Saver & Checkpoint Guidance `[PLAN MODE]`
```text
Use the replit-workflow skill. Tell us whether our current state is clean enough to treat as a safe Replit Checkpoint, and remind us of the next single step without editing code.
```

### Prompt 5E — 2-Strike Rollback Recovery (Start a Fresh Chat After Rolling Back!) `[PLAN MODE]`
*(Click **Rollback** in Replit Checkpoint History to return to your last working version, open a **fresh Agent chat**, and paste this:)*
```text
We rolled back to our last working Replit Checkpoint after a bug loop.
Read replit.md, docs/spec.md, and docs/plan.md.
Do not write code yet.

Here is the small task we were trying to do: [TASK NUMBER & DESCRIPTION]
Here is what went wrong on the earlier attempt: [1-2 SENTENCES]

Propose a simpler, cleaner way to do this one task touching the fewest files possible. Wait for our approval before editing.
```

---

## Phase 6: Real User Validation & Iterating From Feedback (Days 6–12)

### Prompt 6A — Prepare Our 5-Minute Real User Test `[PLAN MODE]`
```text
Use the user-validation skill. Read docs/spec.md and docs/validation.md.
Do not edit code yet.

Give us:
1. A short, natural WhatsApp message (in Arabic and English) to send our live Replit link to real testers in Jordan without over-explaining how the app works.
2. One clear 1-minute mission to give testers that checks Section 3 of docs/spec.md.
3. Three short follow-up questions to ask after they finish.
```

### Prompt 6B — Turn Real User Feedback Into Sprint Fixes `[BUILD MODE]`
```text
Use the user-validation skill and review-and-improve skill.
Here are notes from our latest real testers (anonymized):
[PASTE YOUR TESTER NOTES HERE]

1. Add clean anonymized rows to docs/validation.md and update our current progress count.
2. Identify the top 1-2 friction points that stopped users from completing the core action or enjoying the game.
3. Log them in docs/review-log.md and add them as tiny checkable tasks in Milestone 3 of docs/plan.md.
Do not edit code yet.
```

---

## Phase 7: Launch Polish, Ship Check & 2-Minute Demo Video (Days 12–14)

### Prompt 7A — Make the Shared Link Look Trustworthy `[BUILD MODE]`
```text
Use the launch skill.
Add a clean page <title>, meta description, WhatsApp/Open Graph share preview tags, a simple favicon, and friendly 404/error handling.
Check every link and image alt text. List every file you changed, and remind us to test the published URL in a WhatsApp chat with ourselves.
```

### Prompt 7B — Final Pre-Submission Audit (Do Not Fix Yet) `[PLAN MODE]`
```text
Use the ship-check skill.
Go through EVERY single line of CHECKS.md and docs/security.md and report each one with a 1-sentence reason. Follow stage-specific PASS/FAIL/Pending and OK/RISK rules; final submission requires all final evidence including video. Pending is never PASS.
Also check if we can run `bash check.sh`.
Do not fix anything yet — list the FAIL and RISK items most serious first so we can fix them cleanly one by one.
```

### Prompt 7C — Script Our 2-Minute Video & Amman Live Demo `[PLAN MODE]`
```text
Use the demo-pitch skill.
Read docs/spec.md, docs/validation.md, and inspect our live app features.
Write:
1. A timed 2-minute (120-second) Build Local submission video script with exact screen-recording shots (0:00-0:20 local Jordanian problem, 0:20-1:20 live walkthrough of our real app/game, 1:20-1:45 real user validation proof, 1:45-2:00 closing).
2. A 3-minute backup plan and 5 likely judge Q&A questions (with plain-word answers) in case we are selected for live demos in Amman on January 16.
```
