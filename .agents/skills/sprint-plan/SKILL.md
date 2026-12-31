---
name: sprint-plan
description: Turn an approved docs/spec.md into a 3-milestone micro-task plan in docs/plan.md where every task takes 1-2 minutes to verify in Replit Preview. Use right after spec-review passes and before writing any code.
---

# Sprint Plan (Small-Step Roadmap for 2 Weeks on Replit)

Do not write any app code while running this skill.

## Step 1: Verify the Spec Is Ready
1. Read `replit.md`, `AGENTS.md`, and `docs/spec.md`.
2. If `docs/spec.md` still has `[GUESS]` marks, empty `...` lines, or no checked Build Local track, **stop** and tell the team to finish `spec-review` first.

## Step 2: Recommend the Simplest Replit Tech Stack
Based strictly on Section 4 of `docs/spec.md`, recommend in **2 plain sentences**:
- Use a static browser build only for an approved standalone prototype without accounts, shared state or server secrets.
- For the shared world, confirm a minimal server, real-time transport, persistence and compatible hosting. Check Replit PostgreSQL availability. No server framework or transport is selected by this skill.

Wait for the team's agreement before setting up any new stack.

## Step 3: Draft 3 Milestones of Micro-Tasks
Break the build into the 3 milestones in `docs/plan.md`:
- **Milestone 1: Working Core Skeleton** — Test a simple 3D map, first-person movement and collision, simultaneous touch, one dressed animated model, two clients and reconnect, then a replayable Souq Al-Sukar memory-challenge prototype using six varying target products and approved placeholder stores/products for the three-store concept. Check hosting feasibility early. End with Review Gate 1 (review-and-improve) and discuss risks before expanding.
- **Milestone 2: Real Usage, Polish & Live Link** — Add approved accounts, persistence, dinar transactions, recognizable locations, products, restaurant, seating, audio and responsive menus with RTL where needed. Run launch and Review Gate 2, obtain publishing approval and log actual tester feedback in docs/validation.md.
- **Milestone 3: Feedback & Submission** — Fix real issues first. Consider approved extras only if the core is stable and time remains, starting with cafe cards. Reserve time for ship-check and demo-pitch (two-minute video).

## Micro-Task Rules (Never Break These!)
1. Every task is **one small, visible change** checkable in Replit Preview in **1 to 2 minutes**.
2. Every task line ends with `*(Test: exact 1-line check in browser)*`.
3. If a task needs the word **"and"** twice, split it into two tasks.
4. Never include anything listed under **"Not in version one"** in `docs/spec.md`.
5. Order by dependency and fit the two builders' available days and confirmed deadlines. The time limit covers verification, not implementation. Include relevant CHECKS.md scenarios and separate longer device tests. Discuss scope risks with the team and lead.

## Step 4: Wait for Approval, Then Write `docs/plan.md`
Show the proposed plan first. Only write it into `docs/plan.md` once the team says yes (or gives tweaks). Remind them to show `docs/plan.md` to their Unit Lead and wait for lead approval before starting Task 1.1 with `one-task`.
