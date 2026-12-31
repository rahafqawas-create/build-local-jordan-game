# Rules for the AI Working in This Repo

Read `replit.md` and this file first, every time.

For this Downtown Amman game, use the approved `docs/spec.md` for project decisions and `docs/plan.md` for task order. Apply the gameplay exceptions in `game-development` only within approved scope. If instructions conflict, pause and resolve them with the team. Keep all approval and security rules. Reuse existing code, assets and data. Generic examples are reference only, not requirements. Unit Lead Gate 1 (spec) and Gate 2 (plan) precede implementation; milestone Review Gates are separate. Do not treat a draft or a Pending feature decision as approval.

1. Read `docs/spec.md` before writing any code. If the spec is empty, has `...`, or still has `[GUESS]` marks, ask the team to finish it first using the `idea-to-track` or `spec-review` skill.
2. Work from `docs/plan.md`. Build **one task at a time**. Never do more than the single task asked for.
3. Before editing code, say in one sentence which files you will change and why. Change only those files. Never rewrite a whole file to make a small edit.
4. No new tools, libraries, frameworks, databases, logins, or paid APIs unless `docs/spec.md` names them. If one seems needed, explain why in one sentence and stop for a yes.
5. Nothing listed in `docs/spec.md` under **"Not in version one"** gets built. Ever. Even if mentioned in chat, point to the spec first.
6. Secrets (API keys, passwords, tokens, database URLs) never go in any file in this repo. On Replit, they live in **Tools > Secrets** (or `.env` locally, which git ignores).
7. Never put real user data (real phones, emails, student IDs, names) in code, tests, or examples. Use made-up Jordanian sample data while building.
8. After each task: report actual results. Leave pending work unchecked as Ready to Test and failures unchecked as blocked. Tick only that task in `docs/plan.md` after all required checks pass. Say what changed in **two plain sentences**, give a **30-second test checklist** for Replit Preview (desktop and phone width), and stop.
9. When something breaks, explain the cause in one sentence before fixing it. If **two attempts** do not fix it, stop, summarize what you tried, and recommend rolling back to the last working Replit Checkpoint.
10. Write in plain words. Avoid unnecessary jargon; explain technical terms once when needed so every member learns.
11. After every 2–3 tasks (or when asked to review), run the `review-and-improve` skill to inspect what was built against `docs/spec.md` and record priorities in `docs/review-log.md`.
12. When asked to check before sharing or submitting, go through `CHECKS.md` and `docs/security.md` and report every line as PASS/FAIL or OK/RISK, with stage-specific Pending only for evidence not yet possible. Never call Pending a pass. Never weaken a check to make it pass.
13. No new MCP connectors, plugins, or external services unless the spec names them or the team asks. Prefer read-only access first. See `docs/power-ups.md`.
14. For Arabic or bilingual products, always follow the `rtl` and `responsive` skills so layouts work properly on phones in Jordan.
15. Skills for this repo live in `.agents/skills/`. Use them when the task matches:
    - **Planning:** `idea-to-track`, `spec-review`, `sprint-plan`, `game-design`
    - **Building & Reviewing:** `replit-workflow`, `one-task`, `game-development`, `review-and-improve`, `debug`, `explain`
    - **UI & Engineering:** `design`, `copy`, `responsive`, `rtl`, `frontend`, `backend`, `postgres`
    - **Validation & Submission:** `user-validation`, `launch`, `ship-check`, `demo-pitch`
