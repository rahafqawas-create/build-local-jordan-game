---
name: spec-review
description: Review docs/spec.md before writing docs/plan.md or any code. Checks Build Local track fit, 2-week scope discipline, user validation clarity, and removes [GUESS] marks.
---

# Spec Review (Build Local Gate 1)

1. Read `docs/spec.md`. Do not write or edit any code files.
2. Check every item against this list and report each line as **OK** or **MISSING**:
   - **Section 0:** Product name, registered builders (max 3), exactly ONE Build Local track checked (*Kill a Spreadsheet*, *Build for Here*, or *Build a Game*), and Language/Direction set.
   - **Section 1:** Names one real user in Jordan, one job/fun loop, and one clear reason in a single sentence.
   - **Section 2:** Describes one clear first screen (or 30–60s core game loop) understandable in 5 seconds, with no bloated menus or settings.
   - **Section 3:** One concrete sentence a stranger could check in 1 minute.
   - **Section 4:** Clear YES/NO answers on login, shared saved data, and external APIs (keeps stack minimal for 2 weeks).
   - **Section 5:** Names the first 10 real testers in Jordan and how the live link reaches them by Day 7 (plus official track target noted).
   - **Section 6:** Lists at least 4 tempting features that will NOT be built in Version 1.
   - **Section 7:** Tone chosen, plus natural "Use" and "Never" words.
   - **Cleanliness:** No `[GUESS]` marks and no `...` lines left.
3. Flag any hidden scope creep that could risk missing the **January 10** build deadline (e.g., unapproved complex auth, admin panels, real-money payments, live maps or additional engines). Approved Babylon.js, accounts and simple multiplayer define this game; assess feasibility and propose cuts only for team approval, not automatic removal.
4. Ask the team the **3 sharpest questions** that would most improve clarity or remove remaining `[GUESS]` marks. Wait for their answers.
5. Only after they answer, rewrite `docs/spec.md` keeping their clear words, then remind them to show `docs/spec.md` to their Unit Lead (Gate 1) before running `sprint-plan`.
