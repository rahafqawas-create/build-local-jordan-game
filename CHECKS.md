# Checks (Pre-Share & Pre-Submission)

Run these before sharing your link with real users, and again before the **January 11, 2027** Build Local submission.

Ask Replit Agent (in Plan Mode):
> `Use the ship-check skill. Run every check in CHECKS.md and docs/security.md and report each line as PASS or FAIL. Do not fix anything yet.`

Every required check for the current stage is **PASS** or **FAIL**. During preparation, mark evidence that cannot exist yet Pending; it is never a PASS. Stage-specific Green is not final submission Green.
- Before initial publishing: all applicable Sections 1–5 and 7 plus security must pass; obtain team hosting/cost and publication approval. Section 6 evidence that requires a live URL, testers or final video stays Pending, not waived.
- Immediately after publishing, verify the live URL on independent phone/desktop clients including incognito and multiplayer before inviting testers.
- Before final release: require actual validation evidence, live URL checks and zero open release blockers. Before submission, require every final check including the recorded demo video. Never delete or weaken a check to pass.

---

## 1. Core Kit Files in Place
- `replit.md`, `AGENTS.md`, `docs/spec.md`, `docs/plan.md`, `docs/review-log.md`, and `docs/validation.md` all exist.
- The app entry point exists (either `app/index.html` for a static/plain web app or `package.json` for a Replit fullstack/framework app).

## 2. Planning Docs Are Clean
- `docs/spec.md` has a selected Build Local track (no unselected checkboxes or placeholder `...` lines).
- `docs/spec.md` has no `[GUESS]` marks left.
- No leftover `TODO` or `FIXME` markers in `docs/` or main app code.

## 3. Secrets & Data Safety
- Nothing in the repo looks like a hardcoded API key, password, token, or private key (`sk-`, `AKIA`, `api_key = "..."`, `password = "..."`, `postgres://...`).
- Any real secrets are stored in **Replit Tools > Secrets** (never in source files or chat logs).
- If `.env` exists locally, `.gitignore` ignores `.env` and git does not track it.
- No real personal data (real student phone numbers, emails, IDs) is hardcoded in the code.

## 4. The App or Game Actually Runs
- The app starts cleanly in Replit with no red crash errors in the browser console or server logs.
- Every page has a `<title>` and a `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- If using `app/`, `app/index.html` loads its CSS and JS files, local links resolve, and `app/app.js` has no syntax errors.
- If using `package.json`, the project builds/starts cleanly with no missing dependencies.

## 5. Matches Spec & Mobile/Arabic Quality
- The first screen immediately matches Section 2 of `docs/spec.md` (a stranger understands what to do in 5 seconds).
- Nothing listed under **"Not in version one"** in `docs/spec.md` was built.
- Ordinary menus work at phone width (**360px–390px**) with no sideways scrolling or cut-off buttons. Gameplay fills the landscape viewport on real phones and desktop; check simultaneous touch, safe areas, legibility and fixed HUD controls.
- If the product is Arabic or bilingual, `<html lang="ar" dir="rtl">` is set properly and mixed numbers/English text read cleanly.

## 6. Build Local Submission Readiness (Final Check Before Jan 11)
- Published **live Replit URL** opens cleanly in a **private/incognito browser window on a phone** (not just inside your logged-in Replit Preview).
- `docs/validation.md` has real user testing entries and honest feedback captured.
- `docs/review-log.md` has zero open **"Must Fix Now (Broken)"** items.
- The **2-minute demo video** is recorded, under 2:00, clearly shows the working live app/game, and has clear audio.

## 7. Game scenarios

During development mark unimplemented or untested work Pending. Use N/A only for explicit spec exclusions and cite the exclusion. Record PASS or FAIL from observed tests. At ship-check report every line using the existing binary gate. Missing required evidence fails readiness. For excluded options verify absence against the spec. Automated kit checks alone cannot establish gameplay readiness.

### 7.1 3D rendering
- Spawn facing the recognizable Roman Theater. Check world geometry, models and textures for missing files or load errors.

### 7.2 Player movement
- Walk, run continuously without stamina loss, jump once, reject midair jumps, land and jump again.

### 7.3 Animations
- Watch another dressed player idle, walk, run, jump and sit. Check smooth transitions, clothing fit and stationary employee animations.

### 7.4 Camera controls
- Look up, down and around in first person with mouse and touch. Move, look and act simultaneously on a phone. Check for stuck controls after menus and fixed control positions in RTL.

### 7.5 Multiplayer and synchronization
- Join with two independent clients. Compare usernames, positions, facing and actions. Leave and reconnect without stale or duplicate players.
- If approved for this release, test cafe host start, participant count, valid turns, synchronized result, single reward, disconnect and return from the 2D table.

### 7.6 Collision detection
- Test solid walls, furniture, stairs, door openings and map boundaries. Players can pass through each other.

### 7.7 Saved progress
- Register, choose an avatar, log out in Settings and verify protected access ends. Log in on another device and verify avatar and integer-fils JD balance; confirm no persistent baskets, item ownership or other P0 progression. Check session expiry, logout invalidation and unauthorized HTTP/socket actions.
- Verify server prices and rewards in integer fils. Reject forged prices, insufficient funds and repeated reward claims, including concurrent retries.

### 7.8 NPC interactions and challenges
- At Hashem, verify menu options, employee responses, food and drink orders, confirmed payment and shared seating. Two players can converse independently without hearing each other's dialogue.
- In Souq Al-Sukar, verify three fixed accessible stores, six target products per round with varying selections, independent temporary baskets, correct/wrong/missing outcomes under approved rules, feedback, eligible rewards, replay and return to exploration with no retained basket. Verify forged results and duplicate rewards are rejected.
- Observe a new player moving, looking around and interacting with an eligible object or NPC within one minute of entering the world without help; record actual result in validation.md when testing with real users.

### 7.9 Audio
- After a user gesture check permitted voices, shop calls, ambience, walking and running footsteps, collection and payment feedback, mute and volume. Verify no background music.

### 7.10 Performance
- Record device, browser, load time, frame rate and stalls on real mobile and desktop hardware during exploration and multiplayer. Agree on targets after initial measurements and verify smooth play without significant lag, freezing or crashes.
