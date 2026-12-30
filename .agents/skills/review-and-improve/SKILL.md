---
name: review-and-improve
description: Continuously review what has been built so far against docs/spec.md, spot bugs or UX friction, record prioritized findings in docs/review-log.md, and queue only the top 1-3 improvements into docs/plan.md. Use after every 2-3 tasks, at the end of a work session, or after user testing.
---

# Continuous Review & Improve Loop

This skill is how your team improves quality steadily **without** breaking working features or wasting Replit credits.

**Rule:** Do NOT edit application code during this review pass! Review first, prioritize second, and then fix one task at a time with `one-task`.

## Step 1: Audit What Exists Against the Spec
1. Read `docs/spec.md`, `docs/plan.md`, `docs/review-log.md`, and inspect the current app files (plus `docs/validation.md` if real testers have tried it).
2. Check for drift:
   - Does the first screen immediately deliver Section 2 of `docs/spec.md`?
   - Did anything from **"Not in version one"** sneak in? If yes, flag it for removal.
   - Are there broken flows, missing empty/error states, ugly AI filler text, or missing Arabic/RTL polish?

## Step 2: Guide the Team Through a 5-Point Live Inspection
Give the team 5 concrete, fast checks to perform right now in **Replit Preview** (takes 3 minutes) and wait for their honest feedback:
1. **First-5-second clarity:** If a stranger opened this with zero explanation, would they know what to click or tap?
2. **Main flow / Core loop:** Complete the main task or 1 full game round from start to finish — did anything lag, glitch, or feel awkward?
3. **Edge & error test:** Try submitting blank input, tapping twice fast, or refreshing the page — does it handle it calmly?
4. **Phone check (360px–390px):** Shrink the preview to phone width — any sideways scroll, tiny buttons, or overlapping text?
5. **Language & local tone:** Do the Arabic/English words sound natural for users in Jordan (matching Section 7 of `docs/spec.md`)?

### Game checks during Step 2
Use relevant CHECKS.md scenarios. Verify asset paths, textures, rig fit and animations. Move from exploration into a challenge and back. Test two clients through independent NPC conversations, rewards and reconnect. Record real device performance, simultaneous touches and stuck inputs. Mark missing evidence Pending. Separate early survey interest from anonymous gameplay feedback in docs/validation.md.

## Step 3: Sort Every Finding Into 3 Buckets in `docs/review-log.md`
After the team replies with what they saw, record a new Review Cycle in `docs/review-log.md`:
- **Must Fix Now (Broken):** Crashes, dead buttons, unusable phone layout, broken RTL, security leaks.
- **Improve Next (High Impact — max 3):** Small focused improvements that noticeably boost clarity, delight, or validation conversion.
- **Park for Later (Ignore Before Jan 11):** Tempting extras that do not help win Build Local validation.

## Step 4: Queue ONLY the Top 1–3 Items Into `docs/plan.md`
1. Turn each **Must Fix Now** item and at most **2–3 Improve Next** items into tiny, 1-minute checkable tasks in `docs/plan.md` (each with a `(Test: ...)` note).
2. Record the last known good Replit Checkpoint date/task in `docs/review-log.md`.
3. Stop and tell the team: *"Start a fresh chat and run `one-task` on the first new fix in `docs/plan.md`."*
