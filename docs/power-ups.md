# Power-Ups: Replit Agent Skills & Safe Tools

This starter kit comes pre-loaded with **22 Replit Agent Skills** inside `.agents/skills/`. Replit Agent discovers them automatically — you can also trigger any skill manually in Agent chat by typing `/` (or `+`) or writing *"Use the `skill-name` skill..."*.

---

## Your 22 Built-In Skills

### 1. Planning Your Idea (Days 1–3)
- **`idea-to-track`**: Interviews your team to sharpen your idea, pick the best Build Local track, cut scope for 2 weeks, and draft `docs/spec.md`.
- **`spec-review`**: Audits `docs/spec.md` for missing sections, `[GUESS]` marks, track fit, and validation readiness before any code is written.
- **`sprint-plan`**: Breaks `docs/spec.md` into 3 clear milestones of 1-minute testable micro-tasks in `docs/plan.md`.
- **`game-design`**: Designs a replayable, mobile-first Jordanian game loop, controls and approved feedback; share the live link, not scores for the **Build a Game** track.

### 2. Small-Step Building & Continuous Review (Days 3–13)
- **`game-development`**: Implements and tests approved Babylon.js first-person gameplay, compatible assets, mobile input, multiplayer and server-authoritative persistence.
- **`replit-workflow`**: Teaches Replit Plan Mode vs Build Mode, saving credits, Checkpoints/Rollback, Replit Secrets, and 3-builder teamwork.
- **`one-task`**: Builds **exactly one** unticked micro-task from `docs/plan.md`, stops immediately, and gives a 30-second test checklist.
- **`review-and-improve`**: Audits what you built against `docs/spec.md`, logs issues in `docs/review-log.md` (*Fix Now / Improve Next / Park*), and queues only the top 1–3 improvements.
- **`debug`**: Reproduces errors first, explains the cause in one sentence, changes one thing at a time, and enforces the 2-strike Checkpoint rollback rule.
- **`explain`**: Explains any file, flow, or code change in plain words so every team member understands what they built.

### 3. Look, Arabic/RTL & Core Engineering
- **`design`**: Makes screens look clean and purposeful instead of generic AI templates.
- **`copy`**: Writes clear, short, natural text (English or Jordanian-friendly Arabic) for headlines, buttons, empty states, and errors.
- **`responsive`**: Makes layouts work cleanly on phones (360px–390px) first, then tablets and laptops.
- **`rtl`**: Builds proper Arabic right-to-left (`dir="rtl"`) and Arabic/English bilingual UIs without broken numbers or icons.
- **`frontend`**: Builds clean UI flows with all four states: empty, loading, error, and done.
- **`backend`**: Adds safe server routes, input checks, auth checks, and rate limits (only when `docs/spec.md` needs a server).
- **`postgres`**: Designs safe tables and migrations using **Replit Built-in PostgreSQL** (only when `docs/spec.md` needs shared saved data).
- **`nextjs`**: Optional reference if an advanced team explicitly chooses Next.js (not required on Replit — plain HTML/CSS/JS or Replit's React+Express stack is usually faster for 2 weeks).

### 4. Real Users, Launch & Demo Day
- **`user-validation`**: Helps you run 5-minute unguided tests with real users in Jordan, track evidence in `docs/validation.md`, and turn user friction into sprint tasks.
- **`launch`**: Adds page title, meta description, WhatsApp share preview card, tab icon, and clean 404 handling before sharing your link.
- **`ship-check`**: Runs every item in `CHECKS.md` and `docs/security.md` before you publish or submit.
- **`demo-pitch`**: Writes your tight 2-minute Build Local submission video script + shot list and prepares you for the January 16 Amman live demo.

---

## External Connectors & Integrations (Keep It Lean!)

During a 2-week sprint, **fewer tools = faster shipping**. Only add external APIs or MCP connectors if your spec truly requires them:
1. Prefer Replit's built-in tools first (Replit Publishing, Replit Secrets, Replit Built-in PostgreSQL).
2. Add one external service at a time and test it immediately.
3. Keep all keys inside **Replit Tools > Secrets** — never in files or chat.
4. Never connect real private accounts or real customer databases while testing.
