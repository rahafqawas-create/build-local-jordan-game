# Task 1.4 — Shift Running: Root Cause Investigation

## Current Situation

- WASD movement works perfectly.
- The physical keyboard recognizes both Left Shift and Right Shift.
- Holding Shift + W does not increase movement speed.
- The previous correction changed Shift tracking to use event.code (ShiftLeft / ShiftRight), but the problem remains.
- The current running multiplier is 1.5×.

## Objective

Identify the actual reason running does not work in the live Babylon.js game.

## Investigation

Inspect the complete input-to-movement pipeline:

1. Are keyboard keydown and keyup events received by the actual game canvas?
2. Is Shift detected while Pointer Lock is active?
3. Does the event handler store ShiftLeft and ShiftRight correctly?
4. Does the running state remain active while W is held?
5. Is the running condition actually reached inside the movement update loop?
6. Is the 1.5× multiplier applied to the correct movement-speed variable?
7. Is another movement calculation overwriting the running speed?
8. Is Shift accidentally removed from the pressed-key set by another handler?
9. Do blur, focus, pointer-lock or camera-switch handlers clear Shift unexpectedly?
10. Are there duplicate keyboard event listeners or conflicting input handlers?

## Important Diagnostic Requirement

Trace the actual execution path from:

Physical keyboard → Browser keyboard event → Input state → Running condition → Movement speed → Frame displacement.

Identify exactly where the running state stops working.

If automated checks cannot reproduce real keyboard input, clearly state that limitation.

## Safety Rules

- Inspection only. Do not modify files.
- Do not rewrite the movement system.
- Do not introduce another workaround.
- Preserve the working WASD and mouse-look controls.
- Do not change the running multiplier.
- Do not modify documentation or task statuses.
- Do not commit or push anything.

## Final Report

Explain:
1. The exact root cause.
2. The relevant code locations.
3. Why the previous correction failed.
4. The smallest recommended correction.
5. How we can verify the correction in Preview.

Stop and wait for approval before modifying code.# Sprint Plan — Build Local (IT ZONE PLUS)

After `docs/spec.md` passes `spec-review`, use `sprint-plan` with **Prompt 2A** from `docs/prompts.md` in Replit Plan Mode to propose the plan. After team approval, use **Prompt 2B** in Build Mode to save only the plan.

**Status:** Approved v0.4 — team and Unit Lead Gate 2 approval confirmed 31 December 2026; team and Unit Lead Gate 1 approval for `docs/spec.md` also confirmed on that date. Technology stack, server-side session authentication and currency-only gameplay persistence were approved Dec 31, 2026. Raneem confirmed the three-store Souq Al-Sukar challenge with six varying target products, the mixed tester recruitment group and the first-minute interaction criterion on Dec 31, 2026. Four of 45 implementation task checkboxes are checked (Tasks 1.1, 1.2, 1.3 and 1.4); 41 remain unchecked. See [Review Cycle 1](review-log.md) for the test results of Tasks 1.1 and 1.2. Feature-specific Pending decisions remain gates for their dependent tasks.

**Basis:** Existing customized `docs/plan.md` template, `Jordan_Game_Master_Handoff.md`, and approved `docs/spec.md` v0.4 (including Arabic RTL, mobile landscape, WASD/mouse/Space/Shift/E), and the daily release schedule as a coordination reference. The v0.4 specification restores the original template structure and received team and Unit Lead Gate 1 approval on 31 December 2026. This revision is based on the uploaded team repository snapshot, not a live repository or Replit inspection.

The Unit Lead Gate 1/2 approvals (spec/plan, before implementation) are distinct from Review Gate 1/2 (milestone gameplay reviews, after implementation).

## Micro-Task Rules
- **One task = one small, visible change** you can test in Replit Preview in **1 to 2 minutes**.
- If a task uses the word **"and"** twice, split it into two tasks.
- Build **one checkbox at a time** using the `one-task` skill.
- After each task passes on desktop + phone width, **keep that working Replit Checkpoint** before starting the next one.
- After every **2–3 tasks** (and at the end of every milestone), run the **`review-and-improve`** skill and log findings in `docs/review-log.md`.
- Prefer local Codex-assisted inspection, asset preparation and approved local tests before spending Replit Agent credits. Keep the existing Prompt 0/1/2/3 approval workflow; any local equivalent of a Replit-specific step must be agreed explicitly. Local checks do not replace real-device, two-client, Preview, live-link or required checkpoint checks.
- Use **Prompt 3A** for exactly one approved implementation task. Load only relevant skills, spec/plan sections and files. Reuse systems, keep assets lightweight, and stop after the task's checks. If a task cannot be verified quickly, split it before implementation. A 1–2 minute test is not a 1–2 minute development estimate.
- Do not mark a task complete until its acceptance test has actually passed; report pending manual checks honestly. Preserve existing security, testing and rollback procedures. After two unsuccessful targeted fixes, stop and follow the kit's debugging/rollback instructions.
- One teammate operates Replit Agent or edits a shared implementation area at a time; coordinate credits, use GitHub as the committed source of truth, review diffs and synchronize approved changes. Do not overwrite another teammate's work.

### Approval and scope before implementation

- Team and Unit Lead approved the v0.4 specification at Gate 1 on 31 December 2026. Keep unconfirmed feature details Pending. The Souq Al-Sukar challenge direction is confirmed by Raneem: three fixed stores and six target products varying between rounds. Exact store identities, permissions, product pool/distribution, timing, scoring, replay and reward rules remain pending; do not implement store-specific logic until the relevant details are approved.
- Team and Unit Lead approved this v0.4 plan at Gate 2 on 31 December 2026 through the existing Prompt 2A/2B workflow. Confirm remaining architecture details, hosting feasibility, authentication implementation details and task sequence against the current `AGENTS.md`, `replit.md`, `docs/prompts.md`, `sprint-plan` and `one-task` skills. Verify Prompt 0 status for the imported project before implementation.
- **Priority:** P0 Must Have first; P1 Should Have only after stable P0; P2 Could Have / Extra Time parked unless separately approved and scheduled. Any reduction of P0 requires team approval; a prototype alone is not a finished MVP.
- **Timing:** The milestone day ranges below are retained from the template as reference targets, not a new schedule. Rebaseline against actual available workdays as of Dec 31, 2026, after the first technical spike. Jan 9 freeze and Jan 11 submission are kit targets, not independently verified competition deadlines. Confirm dates, tester requirements and deployment budget with the lead. Protect the final testing and submission window; do not promise that every P0 task fits before measuring effort.

### Technical direction — approved stack; remaining details Pending

| Component | Decision / status |
| --- | --- |
| Browser frontend | **Confirmed:** Babylon.js, HTML, CSS, JavaScript; first-person, mobile landscape, desktop keyboard/mouse, Arabic RTL text. |
| Backend | **Approved:** Node.js + Express.js. Recommend simple same-origin frontend/API; confirm runtime and hosting compatibility before implementation. |
| Real-time transport | **Approved:** Socket.IO. Verify hosting, independent clients and reconnect behavior; no alternative transport without team approval. |
| Persistence | **Approved:** Replit PostgreSQL for accounts, sessions, appearance and integer-fils balance. Balance is the only persistent P0 gameplay progression value. Verify actual availability and cost. No localStorage substitute or permanent item inventory. |
| Authentication | **Approved:** secure registration, login and PostgreSQL-backed server-side sessions; see details below. Reject unauthorized and cross-account actions. |
| State boundaries | Client renders and collects input; server validates identity, multiplayer actions and game results, balances, purchases and rewards; compute authoritative results and prices from trusted state. Transient presence/movement/animations must not cause per-frame database writes. |
| Data model (conceptual) | Private account identity, player profile/appearance, session records and integer-fils balance; minimal durable reward-claim identity or equivalent duplicate-prevention mechanism as needed. Exact schema, constraints and session-store implementation Pending architecture approval. |
| Assets / gameplay | **Approved:** GLB/glTF (GLB preferred), Babylon.js built-in collisions/gravity, rendering, scene management and animation; tested compatible rigs, reusable low-poly assets, content/config separate from logic. No separate physics engine, React, Next.js or unnecessary dependencies without explicit approval. |
| Audio | **Approved options:** Babylon.js Audio or Web Audio API for spatial sources, ambience, NPC voices, footsteps and interaction feedback; select the simpler suitable option before audio tasks. No background music. |
| Version control | **Approved:** GitHub. |
| Performance | Prioritize smooth mobile and desktop rendering/input; lightweight assets, reuse, simple collision shapes, bounded synchronization, real-device measurements. Numeric targets Pending. |
| Deployment | Replit intended; verify public HTTPS, persistent database, real-time transport, costs and reconnect behavior. No paid purchase/deploy without approval. |

**Authentication approach (Approved):** same-origin Express server-side sessions backed by PostgreSQL, using an opaque session ID in an HttpOnly, Secure (HTTPS), SameSite cookie; rotate the session on login, expire and invalidate it server-side on logout, apply CSRF protection and login rate limits, and validate the same session on Socket.IO connections and protected actions. Hash passwords with Argon2id where supported, or scrypt if Argon2id is unavailable; use unique salts and reviewed cost settings. Prefer maintained session middleware and a compatible PostgreSQL store (e.g. express-session with a PostgreSQL adapter), subject to dependency approval. Never store session tokens in localStorage. See OWASP references in `docs/spec.md`. Confirm exact compatible dependencies, hashing parameters and session lifetime before the relevant tasks; no package installation yet.

**Persistence scope (Approved):** Virtual JD balance is the only persistent gameplay progression value in P0. Preserve account/session data and previously agreed saved avatar appearance separately. Do not save collected products, challenge baskets, purchased items, levels, XP, achievements or mission progress. Keep challenge collection transient and clear it for new rounds; retain only the minimal technical records needed for transaction integrity and duplicate reward prevention. No new inventory task. Any optional future progression (including passport persistence) requires separate approval; preserve the existing P1/P2 priorities.

### Ownership and parallel preparation

**T = technical implementation teammate; R = Raneem (game design/assets); Both = joint review or QA.** Dependencies refer to task IDs; all implementation tasks also depend on plan approval. Asset preparation can run in parallel locally; R supplies approved map references, assets and permission/license information, actual menus/products/prices, dialogues/audio, and UI content before their integration tasks. T owns integration, GitHub synchronization, technical checks and Replit Agent execution. Agree file ownership before editing; keep the checklist below as the single task tracker.

---

## Milestone 1: Working Core Skeleton (Target: Days 3–6)
*Goal: An ugly-but-working version of the #1 user action or core game loop runs cleanly in Replit Preview.*

Use temporary primitives and test data, not final map art. Temporary multiplayer identities and simulated challenge feedback are prototype-only, not final accounts or authoritative currency.

- [x] Task 1.1: Initialize the approved Babylon.js browser scene, canvas, camera, light and render loop. **Owner:** T. **Depends:** approval gates. *(Test: placeholder ground/cube renders on desktop and phone without blocking console errors.)*
- [x] Task 1.2: Build a compact graybox street, room, doorway, obstacle and placeholder spawn. **Owner:** T; R supplies rough layout. **Depends:** 1.1. *(Test: the graybox is visible with clearly identified spawn and test locations.)*
- [x] Task 1.3: Implement first-person keyboard movement and mouse look. **Owner:** T. **Depends:** 1.2. *(Test: WASD moves in the expected directions; mouse looks horizontally/vertically.)*
- [x] Task 1.4: Add unlimited Shift running. **Owner:** T. **Depends:** 1.3. *(Test: holding Shift increases movement speed; releasing restores walking; no stamina limit.)*
- [ ] Task 1.5: Add grounded Space jump with Babylon.js built-in gravity and landing. **Owner:** T. **Depends:** 1.3. *(Test: repeated Space in midair cannot double-jump; character lands.)*
- [ ] Task 1.6: Enable Babylon.js built-in solid world collisions and map boundaries. **Owner:** T. **Depends:** 1.2, 1.5. *(Test: wall/obstacle/boundary cannot be crossed; valid doorway remains passable.)*
- [ ] Task 1.7: Add landscape mobile input with left virtual joystick and touch look. **Owner:** T; R reviews layout. **Depends:** 1.3. *(Test: on a real phone move and look simultaneously; no stuck input after release.)*
- [ ] Task 1.8: Connect mobile run, jump and interaction input to shared gameplay actions. **Owner:** T. **Depends:** 1.4–1.7. *(Test: right-side controls generate the intended actions while moving/looking; interaction is verified fully in 1.13.)*
- [ ] Task 1.9: Import one permitted dressed rigged GLB/glTF avatar (GLB preferred) with compatible animations. **Owner:** T + R. **Depends:** 1.1; approved test asset. *(Test: actual model loads; idle/walk/run/jump clips play and transition without visible rig failure; identify sitting clip availability.)*
- [ ] Task 1.10: Spike Node.js/Express + Socket.IO real-time server connection and basic presence with temporary identities. **Owner:** T. **Depends:** 1.1; architecture approval. *(Test: two independent clients connect, join and leave; stale presence clears; no duplicate presence on reconnect. Confirm intended hosting supports the transport before proceeding.)*
- [ ] Task 1.11: Synchronize remote avatar position, orientation and username. **Owner:** T. **Depends:** 1.3, 1.9, 1.10. *(Test: two clients see each other move/turn; players pass through each other without blocking.)*
- [ ] Task 1.12: Synchronize idle/walk/run/jump animation states. **Owner:** T. **Depends:** 1.4, 1.5, 1.9, 1.11. *(Test: other client sees each relevant state change; record visible jitter and responsiveness.)*
- [ ] Task 1.13: Implement reusable in-reach look/raycast interaction with E and mobile action. **Owner:** T. **Depends:** 1.6, 1.8. *(Test: one placeholder target responds once within reach; out-of-reach target does not.)*
- [ ] Task 1.14: Prototype the Souq memory challenge product-list presentation and independent challenge start. **Owner:** T + R. **Depends:** 1.13; team-approved prototype-only list/flow. *(Test: two clients can start separate placeholder rounds with six target products selected from a team-approved placeholder pool; one does not change the other's list.)*
- [ ] Task 1.15: Add temporary basket collection using reusable interaction. **Owner:** T. **Depends:** 1.14. *(Test: select a placeholder product; it appears in the current player's temporary basket only.)*
- [ ] Task 1.16: Add prototype result feedback and round reset. **Owner:** T + R. **Depends:** 1.15; approved prototype outcome rules. *(Test: correct/incorrect example rounds produce expected feedback; replay clears basket; no permanent inventory or real balance update.)*
- [ ] **Review Gate 1:** Run `review-and-improve`, log issues in `docs/review-log.md`, and fix any broken blockers before Milestone 2. Verify a complete graybox loop, real-phone input, two-client presence/motion/animation, collision, and independent placeholder rounds. Record measured loading/FPS/network observations and agree realistic targets/capacity with the team. Rebaseline remaining scope and time; obtain approval for any changes. **Owner:** Both.

---

## Milestone 2: Real Usage, Polish & Live Link (Target: Days 7–9)
*Goal: Real data/persistence (if in spec), mobile + Arabic/RTL polish, and published public Replit URL ready for real testers.*

P0 only. Content tasks are blocked until their specific choices, actual data/assets and permissions are approved. Keep temporary geometry until approved replacements pass the same gameplay tests.

- [ ] Task 2.1: Establish Replit PostgreSQL connection and minimal persistent account/profile storage. **Owner:** T. **Depends:** Gate 1; approved schema and environment. *(Test: test record survives a restart; database credentials remain server-only.)*
- [ ] Task 2.2: Implement secure registration (email, username, password). **Owner:** T. **Depends:** 2.1; approved authentication approach; confirmed hashing parameters and approved required dependencies. *(Test: valid fake account registers; invalid/duplicate input is rejected; stored password uses approved salted password hashing; repeated abuse is limited.)*
- [ ] Task 2.3: Implement login and protected session handling. **Owner:** T. **Depends:** 2.2. *(Test: correct login succeeds; wrong password, expired sessions, CSRF attempts and unauthorized requests fail safely; session ID rotates on login, server-side session is stored in PostgreSQL, and cookie/session protections match the approved approach; no session token in localStorage.)*
- [ ] Task 2.4: Implement logout/session invalidation. **Owner:** T. **Depends:** 2.3. *(Test: logout invalidates the server-side session and prevents subsequent protected access.)*
- [ ] Task 2.5: Bind multiplayer connections and reconnects to authenticated player identity. **Owner:** T. **Depends:** 1.10–1.12, 2.3, 2.4. *(Test: two real test accounts connect; invalid session fails; reconnect avoids duplicate presence; logout removes access.)*
- [ ] Task 2.6: Implement server-authoritative persistent integer-fils balance. **Owner:** T. **Depends:** 2.1, 2.3; approved starting JD. *(Test: same account restores correct balance on another device; direct unauthorized balance changes fail.)*
- [ ] Task 2.7: Implement validated reward claim with duplicate prevention. **Owner:** T. **Depends:** 2.6; approved reward rules. *(Test: eligible server-validated test completion credits once; forged and duplicate claims are rejected.)*
- [ ] Task 2.8: Implement validated purchase transaction using authoritative prices. **Owner:** T. **Depends:** 2.6; approved pricing data. *(Test: valid purchase debits exact fils; insufficient funds, invalid item and client price tampering fail.)*
- [ ] Task 2.9: Add fully dressed male/female avatar selection for onboarding. **Owner:** T + R. **Depends:** 1.9, 2.3; approved compatible assets/defaults. *(Test: choose either preset; no undressed appearance; first-time selection enters world.)*
- [ ] Task 2.10: Save and restore avatar choice. **Owner:** T. **Depends:** 2.1, 2.9. *(Test: re-login on another device restores appearance and skips repeated onboarding.)*
- [ ] Task 2.11: Integrate agreed wardrobe variants using compatible reusable assets. **Owner:** T + R. **Depends:** 2.9, 2.10; approved colors/rig/permissions. *(Test: each approved hoodie/jeans/sneakers/hijab/shemagh option fits, animates and restores; split by garment if needed. Any scope reduction requires approval.)*
- [ ] Task 2.12: Integrate compact approved Downtown map and Roman Theater spawn. **Owner:** T + R. **Depends:** 1.6; approved map references/scale/boundaries. *(Test: recognizable landmark, safe spawn, navigable streets, no blocked exits or wall penetration.)*
- [ ] Task 2.13: Integrate approved required venue shells/interiors with usable entrances. **Owner:** T + R. **Depends:** 2.12; venue and permission decisions. *(Test: required venues can be entered; decorative buildings need no interior; collisions and mobile load remain acceptable. Split per venue as needed.)*
- [ ] Task 2.14: Add reusable stationary NPC interaction with player-specific predefined choices. **Owner:** T + R. **Depends:** 1.13, 2.5, 2.13; approved dialogue data. *(Test: two players interact with the same NPC independently; choices do not overwrite each other.)*
- [ ] Task 2.15: Integrate the three approved fixed Souq Al-Sukar stores and product assets/data. **Owner:** T + R. **Depends:** 1.14–1.16, 2.13; exact store identities, permissions and approved product pool/distribution. *(Test: all three fixed stores are accessible; required products are recognizable and selectable at their correct approved locations; content is separate from logic.)*
- [ ] Task 2.16: Apply the six-target Souq memory-challenge selection, approved timing and server-validated completion rules. **Owner:** T + R. **Depends:** 2.15; approved product pool/distribution, timer, scoring and replay decisions. *(Test: six target products are selected per round and selections vary between rounds; correct, wrong and incomplete/timeout rounds produce approved outcomes; forged client results fail; independent replay works, a new round clears the basket and collected items do not persist across login sessions. Split timing and result logic if needed.)*
- [ ] Task 2.17: Connect memory challenge to validated server reward claims. **Owner:** T. **Depends:** 2.7, 2.16. *(Test: eligible result credits correct balance once; forged/duplicate/ineligible claim fails; two independent players do not interfere.)*
- [ ] Task 2.18: Add Hashem menu selection through NPC dialogue. **Owner:** T + R. **Depends:** 2.14; authorized references, actual menu and prices. *(Test: correct approved Arabic items and virtual JD prices appear; select food/drink.)*
- [ ] Task 2.19: Connect Hashem checkout and purchase confirmation. **Owner:** T. **Depends:** 2.8, 2.18; approved purchase presentation. *(Test: valid order debits balance exactly; invalid/unaffordable order is rejected; correct confirmation appears.)*
- [ ] Task 2.20: Add reusable seating with sitting animation. **Owner:** T + R. **Depends:** 1.9, 1.12, 1.13, 2.13; compatible sit clip and table placement. *(Test: two clients can sit at the same table as approved; other player sees sitting; both can resume exploration.)*
- [ ] Task 2.21: Connect permitted prerecorded NPC voice replies using the approved audio API choice. **Owner:** T + R. **Depends:** 2.14, 2.18; approved scripts/recordings and selection of Babylon.js Audio or Web Audio API. *(Test: correct reply plays for initiating player; simultaneous dialogues do not leak into each other.)*
- [ ] Task 2.22: Add approved ambience, footsteps and interaction feedback sounds. **Owner:** T + R. **Depends:** 1.4, 2.17, 2.19, 2.21; licensed clips. *(Test: mobile user gesture enables audio; sounds follow approved events and spatial attenuation responds to listener position where applicable; no background music. Split by sound category if needed.)*
- [ ] Task 2.23: Add Arabic RTL account screens and HUD (balance, gameplay controls). **Owner:** T + R. **Depends:** 2.3, 2.6, 2.9, 2.17. *(Test: Arabic text is readable on landscape phone and desktop; controls are not mirrored; balance updates correctly. Split account UI/HUD if needed.)*
- [ ] Task 2.24: Add Settings with mute/volume and logout controls. **Owner:** T + R. **Depends:** 2.4, 2.22, 2.23. *(Test: mute/volume affects audio; logout securely returns to login.)*
- [ ] Task 2.25: Verify the full P0 flow against approved spec, `CHECKS.md` and security requirements on real devices. **Owner:** Both. **Depends:** 2.1–2.24. *(Test: register, select avatar, explore, see another player, play challenge, buy at Hashem, sit, log out, restore account on another device; record actual results and measured FPS/loading/responsiveness on mobile and desktop; verify forged game results, balance changes and purchases are rejected.)*
- [ ] **Review Gate 2:** Run `launch` + `review-and-improve` and the initial pre-publish `ship-check` stage, publish live on Replit, test on a real phone in incognito mode, and share with first real testers (`docs/validation.md`). **Owner:** T (approved deployment), Both (QA/validation). **Depends:** 2.25 and verified P0/security, approved hosting/cost and publication consent. Pass the post-publish checks on independent phone and desktop clients, not only editor Preview, before inviting testers. Recruit the first 10 testers from a mixed group of university students, friends and family in Jordan. Observe whether each new player can independently move, look around and interact with an eligible object or NPC within one minute after entering the world (spec Section 3 / AC-13); record actual results and anonymous feedback in docs/validation.md. Separate pre-build survey results from gameplay validation. No private contact details in the repository.

---

## Milestone 3: User Feedback Improvements & Submission (Target: Days 10–13)
*Goal: Fix the top 2–3 real friction points from user testing, freeze new features by Jan 9, pass `ship-check`, and record the 2-minute demo video.*

- [ ] Task 3.1: *(Added from `docs/validation.md` & `docs/review-log.md` after real user testing)* Fix the highest-priority verified friction point. **Owner:** T; R reviews. **Depends:** Gate 2. *(Test: reproduce actual issue before fix; verify resolution and affected core flow afterward.)*
- [ ] Task 3.2: *(Added from `docs/validation.md` & `docs/review-log.md` after real user testing)* Fix the next highest-priority issue. **Owner:** T; R reviews. **Depends:** 3.1. *(Test: define from evidence, then retest; add a separate micro-task for a third issue if justified.)*
- [ ] Task 3.3: Run `ship-check` for final release (`CHECKS.md` + `docs/security.md`) and verify published URL on mobile; final video evidence is checked at Submission Gate after Task 3.4. **Owner:** Both. **Depends:** 3.1, 3.2; any approved optional work finished or removed before freeze. *(Test: run applicable automated checks including `check.sh` where available, manual real-device/multiplayer/security checks, confirm final approved public build and link. No unresolved release blockers.)*
- [ ] Task 3.4: Run `demo-pitch` to script and record the 2-minute submission video (under 2:00). **Owner:** Both. **Depends:** 3.3. *(Test: video shows actual working features, is under 2 minutes, and link is accessible under confirmed submission rules.)*
- [ ] **Submission Gate (Jan 11):** Submit live Replit link + 2-minute video early! **Owner:** Both; T coordinates submission. **Depends:** 3.3, 3.4; confirm official deadline and requirements with lead. *(Test: every final ship-check requirement including video and validation evidence passes before submission; correct links submitted and receipt/confirmation verified.)*

### Conditional P1 / P2 work (not scheduled or authorized)

Only after P0 is stable, real-user blockers are fixed, and the team confirms capacity before the freeze may any optional feature be turned into numbered micro-tasks with dependencies and acceptance tests in this same plan. Do not implement this backlog as one task. Preserve time for Task 3.3 and submission. If capacity is insufficient, leave all optional work deferred.

| Priority | Candidate | Preconditions and acceptance direction |
| --- | --- | --- |
| P1 first | Café multiplayer card game | Approve café, exact rules/player count/start/leave/rewards first. Split into table/session, host readiness, 2D view, server-valid turns/result, disconnect/return and reward verification. Two or approved number of independent clients complete valid game. |
| P1 next (proposed first by Raneem; Rahaf approval pending) | Quick Chat | Approve predefined Jordanian phrases; validate send/receive with two clients, no unrestricted chat. |
| P1 next | Additional vegetable/fruit shops | Approved venues/menu/prices; reuse NPC/purchase system; no permanent inventory. |
| P1 next | Tourism passport | Approved stamp conditions and any separately approved future persistence; verify eligible stamp and restore only if persistence is approved. |
| P1 next | Expanded customization / visual polish | Approved compatible assets; retain performance and prior saved appearance behavior. |
| P2 | Cable car, photography, proximity usernames, café ordering, additional venues/mini-games, optional clothing, email verification/recovery | Parked. No third mini-game until first two are secure. Separate approval and criteria required. |

### Review reminder

This approved v0.4 plan preserves the three milestone headings, micro-task rules, review gates, submission gate, task IDs, ownership, dependencies and acceptance tests. The task checkboxes track current progress. The task count is not a promise of feasibility within the original day ranges; rebaseline based on actual measurements and remaining time. Keep feature-specific decisions Pending until approved for their dependent tasks, verify Prompt 0 status, and follow the approved plan one task at a time under the current repository instructions.
