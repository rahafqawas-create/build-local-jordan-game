# Replit Agent Instructions — IT ZONE PLUS Build Local Kit

Read this file and `AGENTS.md` first before planning or editing any code.

## Project Context
This repository is the **IT ZONE PLUS (Hashemite University)** starter kit for the **Build Local** competition by Product Folks (Jordan).
- **Team rule:** Maximum 3 registered builders per team. Keep explanations clear for mixed-experience students using Replit for the first time.
- **Core rule:** Write the spec first, break it into tiny steps second, build one task at a time third, and review before moving on.

For this Downtown Amman game, use the approved `docs/spec.md` for project decisions and `docs/plan.md` for task order. Apply the gameplay exceptions in `game-development` only within approved scope. If instructions conflict, pause and resolve them with the team. Keep all approval and security rules. Reuse existing code, assets and data. Generic examples are reference only, not requirements. Unit Lead Gate 1 (spec) and Gate 2 (plan) precede implementation; milestone Review Gates are separate. Do not treat a draft or a Pending feature decision as approval.

## Mandatory Working Rules on Replit
1. **Read files before acting:** Always read `AGENTS.md`, `docs/spec.md`, and `docs/plan.md` before writing code. Also check `docs/review-log.md` during improvement passes.
2. **Respect Plan Mode:** When the user asks to brainstorm, review, plan, or explain — or asks "do not write code yet" — **do not edit code files**. Wait for approval.
3. **Never build from an unfinished spec:** If `docs/spec.md` is empty, still has `...`, or contains `[GUESS]` marks, stop and guide the team to finish it first using the `idea-to-track` or `spec-review` skill.
4. **One small task at a time:** Build only the single unticked task requested from `docs/plan.md`. Announce which files you will touch in one sentence before editing. Never rewrite whole files for a small change.
5. **Respect "Not in version one":** Never build anything listed under "Not in version one" in `docs/spec.md`, even if casually mentioned in chat — point to the spec and ask first.
6. **Protect Replit credits (2-strike rule):** If a bug or error is not fixed after 2 attempts, **stop editing**. Explain what you tried and what failed in plain words, and tell the team they can roll back to their last working Replit Checkpoint and start a fresh chat with that summary.
7. **Keep the stack simple:**
   - Start with the plain web files in `app/` (`index.html`, `style.css`, `app.js`) for static tools and simple browser games that need no shared database or login.
   - Only add a backend, login, or **Replit Built-in PostgreSQL** when `docs/spec.md` clearly requires shared saved data or accounts — explain why in one sentence and wait for the team's approval first.
8. **Secrets stay in Replit Secrets:** Never hardcode API keys, tokens, passwords, or database URLs in any file. Always instruct the team to add them in **Replit Tools > Secrets** and read them from environment variables on the server only.
9. **After every build task:**
   - Report actual results. Leave pending work unchecked as Ready to Test and failures unchecked as blocked. Tick only the requested task in `docs/plan.md` after all required checks pass.
   - Summarize what changed in **2 plain sentences**.
   - Give a **30-second test checklist** (exact clicks/taps to check in Replit Preview on desktop and phone width).
   - Remind the team to verify it works before starting the next task (and to keep this working state as a clean Replit Checkpoint).

## Skills Directory (`.agents/skills/`)
**Proactively load the matching skill below whenever the user's request fits its purpose — even if the user did not name the skill explicitly** (and also whenever triggered via `/` or by name):

### Planning Your Idea
- `idea-to-track`: Interview the team, pick a Build Local track (*Kill a Spreadsheet*, *Build for Here*, or *Build a Game*), cut scope for 2 weeks, and draft `docs/spec.md`.
- `spec-review`: Audit `docs/spec.md` for missing pieces, track fit, and validation clarity before writing code.
- `sprint-plan`: Turn `docs/spec.md` into 3 milestones of 1-minute checkable micro-tasks in `docs/plan.md`.
- `game-design`: Design a replayable, mobile-friendly Jordanian game loop for the *Build a Game* track.

### Small-Step Building & Continuous Review
- `replit-workflow`: Guide Replit beginners on Plan Mode, Build Mode, saving credits, Checkpoints/Rollback, Secrets, and 3-builder collaboration.
- `game-development`: Implement or test approved Babylon.js first-person gameplay, assets and multiplayer. Keep private progress separate from live movement.
- `one-task`: Implement exactly one micro-task from `docs/plan.md`, then stop with a 30-second test checklist.
- `review-and-improve`: Review what was built against `docs/spec.md`, log issues in `docs/review-log.md` (*Fix Now / Improve Next / Park*), and queue only the top 1–3 fixes in `docs/plan.md`.
- `debug`: Reproduce first, state the cause in one sentence before editing, change one thing at a time, and obey the 2-strike rollback rule.
- `explain`: Explain how the app or any file works in plain words (great for learning and Amman demo Q&A).

### UI, Arabic/RTL & Technical Quality
- `design`: Make screens look clean and intentional, not generic AI-generated templates.
- `copy`: Write clear, natural headlines, buttons, labels, and error messages (English or Jordanian-friendly Arabic).
- `responsive`: Build mobile-first layouts that work on phones (360px–390px) up to laptops.
- `rtl`: Build proper Arabic right-to-left (`dir="rtl"`) or Arabic/English bilingual interfaces.
- `frontend`: Build clean UI screens with empty, loading, error, and done states.
- `backend`: Build safe server routes, input validation, auth checks, and rate limits (only when the spec needs a backend).
- `postgres`: Design safe tables and migrations using Replit Built-in PostgreSQL (only when the spec needs saved shared data).
- `nextjs`: Optional reference only if an advanced team explicitly picks Next.js in `docs/spec.md`.

### Validation, Launch & Demo Submission
- `user-validation`: Plan and log real Jordanian user tests in `docs/validation.md` and turn real friction into next-sprint fixes.
- `launch`: Set page title, description, WhatsApp/social preview card, tab icon, and friendly error pages before sharing.
- `ship-check`: Run `CHECKS.md`, `docs/security.md`, and Replit Publishing verification before sharing or submitting.
- `demo-pitch`: Script the 2-minute Build Local submission video and prepare the Amman live demo.
