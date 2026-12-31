# IT ZONE PLUS — Build Local Replit Starter Kit

A step-by-step starter kit built for **IT ZONE PLUS** (Competitions Unit, Faculty of Information Technology, Hashemite University) to plan, build, review, validate, and publish a working product or game on **Replit** for the **Build Local** competition by Product Folks.

> **Golden Rule:** Plan first. Build one tiny step at a time. Review often. Test with real people early.

---

## Competition Snapshot (Build Local)

- **Tracks (pick one):**
  1. **Kill a Spreadsheet:** Replace a messy workflow currently run on Excel, WhatsApp, or paper.
  2. **Build for Here:** Solve a real problem specific to life, study, or work in Jordan.
  3. **Build a Game:** Build a replayable game rooted in Jordanian culture, dialect, or everyday life.
- **Key Dates:**
  - **Build Period:** December 27, 2026 – January 10, 2027
  - **Submission Deadline:** January 11, 2027 (Live published link + 2-minute demo video)
  - **Live Demos (Selected Projects):** January 16, 2027 in Amman
- **Team Rule:** Maximum **3 registered builders** per team. Only the registered builders write prompts/code in the team's Replit project. Supporting IT ZONE PLUS contributors help with beta testing, user outreach, Arabic copy feedback, and demo rehearsals.

---

## Start Here on Replit (10-Minute Setup)

1. **Import this starter kit into Replit:**
   - **Option A (Recommended — from GitHub):** Push this folder to a GitHub repository (or use the unit's template repo), open Replit, click **Create App → Import from GitHub**, and paste the repository URL.
   - **Option B (From ZIP/Folder):** Create a new blank HTML/CSS/JS (or Web) project in Replit and upload all files from this folder — **making sure `.agents/skills/` and `replit.md` are included** (hidden folders starting with `.` matter!).
2. **Verify Replit sees your kit:**
   - Open Replit Agent chat in **Plan Mode** (or ask without editing code) and paste **Prompt 0** from [`docs/prompts.md`](docs/prompts.md).
3. **Never jump straight into coding!**
   - Follow [`docs/prompts.md`](docs/prompts.md) in order from **Phase 1 (Idea & Spec)** → **Phase 2 (Sprint Plan)** → **Phase 3 (Build 1 Small Task + Review Loop)**.

---

## The Two-Week Loop That Saves Credits & Prevents Messy Apps

Every time you work in Replit Agent, follow this exact loop:

1. **PLAN (`Plan Mode`):** Discuss the spec, review what exists, or break work into tiny tasks **before** letting Agent edit files.
2. **BUILD 1 TASK (`Build Mode`):** Run `one-task` to build **only the next single checkbox** in `docs/plan.md`.
3. **CHECK (30 seconds):** Test the exact clicks/taps in **Replit Preview** at both laptop and phone width.
4. **CHECKPOINT OR ROLLBACK:**
   - If it works → keep this clean Replit Checkpoint and move on.
   - If it breaks twice → **stop burning credits**, roll back to the last working Checkpoint, and start a fresh chat.
5. **REVIEW & IMPROVE:** After every 2–3 tasks (or at the end of each day), run `review-and-improve` to log fixes in `docs/review-log.md` and queue only the top 1–3 improvements.
6. **VALIDATE EARLY:** Publish a working v1 by **Day 6–8** so real Jordanian users test it while you still have days left to improve it!

---

## What Is Inside This Kit

| File / Folder | What It Is For |
|---|---|
| `replit.md` | Automatic instructions Replit Agent reads every time you chat. |
| `AGENTS.md` | Core rules shared across AI tools (keeps Agent disciplined). |
| `docs/prompts.md` | **Your main day-by-day handbook.** Copy-paste guided prompts from Day 1 to Demo Day. |
| `docs/spec.md` | Your concise numbered product/game blueprint plus detailed game appendix. Fill this with Agent before coding. |
| `docs/plan.md` | Your 3-milestone micro-task checklist. Agent builds one task at a time from here. |
| `docs/review-log.md` | Your continuous review & improvement tracker (*Fix Now / Improve Next / Park*). |
| `docs/validation.md` | Your real user testing & validation evidence log for Build Local judges. |
| `docs/examples/` | 3 original example specs for learning only; not requirements for our game. The generic 60-second quiz, no-login and localStorage example must not override our approved spec. |
| `docs/deploy.md` | How to publish your live link on Replit and manage Replit Secrets safely. |
| `docs/security.md` | Simple pre-launch safety checklist. |
| `.agents/skills/` | **22 ready-to-use Replit Agent skills (including game-development)** (trigger via `/` in Agent chat or by name). |
| `CHECKS.md` & `check.sh` | Pre-demo green/red quality checks. |
| `app/` | Clean working starter web page (`index.html`, `style.css`, `app.js`). |

---

## Built-In Replit Agent Skills (`.agents/skills/`)

You can trigger any skill in Replit Agent by typing `/` (or `+`) and picking the skill, or writing *"Use the `skill-name` skill..."*.

- **1. Planning Your Idea:** `idea-to-track`, `spec-review`, `sprint-plan`, `game-design`
- **2. Small-Step Building & Continuous Review:** `replit-workflow`, `one-task`, `game-development`, `review-and-improve`, `debug`, `explain`
- **3. Look, Language & Quality:** `design`, `copy`, `responsive`, `rtl`, `frontend`, `backend`, `postgres` *(plus `nextjs` optional)*
- **4. Real Users, Launch & Demo:** `user-validation`, `launch`, `ship-check`, `demo-pitch`

---

## Need Help?
- **Members:** Start with [`docs/prompts.md`](docs/prompts.md) — every single step has a ready-to-copy prompt.
- **Stuck for more than 15 minutes or 2 broken fixes?** Stop prompting, roll back to your last working Checkpoint, and message your Unit Lead with a screenshot and what you tried.
