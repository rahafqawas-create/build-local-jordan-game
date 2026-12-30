---
name: debug
description: Find and fix the root cause when something breaks, an error appears in Replit Console or browser DevTools, or a fix fails. Enforces a 1-sentence cause explanation and the 2-strike Replit Checkpoint rollback rule.
---

# Debug (Replit Credit-Safe Bug Fixing)

1. **Reproduce it first.** State the exact clicks/taps that trigger the problem. If you cannot reproduce it, ask the team for the exact steps, browser console error, or screenshot.
2. **Read the whole error:** Inspect the Replit Console / server logs and browser console. Quote the first real error line to the team in plain words.
3. **Explain before editing (Rule 9):** State the root cause in **one plain sentence** before changing any code. If unsure, state the one check you will run to confirm the cause.
4. **Change one thing at a time.** Make the smallest targeted fix, then test the exact reproduction steps again.
5. **Fix the cause, not the symptom.** Never hide an error, swallow exceptions silently, or delete/weaken a check in `CHECKS.md` to make it look green.
6. **Obey the 2-Strike Checkpoint Rollback Rule:** If **two focused attempts** do not fix the bug (or if a fix breaks something else), **STOP editing immediately** so you do not burn Replit credits in a loop!
   - Summarize in 3 short bullets what you tried and what you learned.
   - Tell the team to **Roll back** to their last working Replit Checkpoint, open a **fresh Agent chat**, and paste **Prompt 5E** from `docs/prompts.md`.
7. **When fixed:** Tell the team in 2 plain sentences what was wrong, what changed, and the exact 15-second check in Replit Preview to verify it works.

## Game reproduction
During reproduction check asset paths and case, texture loads, skeleton and animation clips. Trace transitions between movement, menus and challenges. Compare two clients across disconnect and reconnect. Record real phone multi-touch behavior, load times and frame rate before and after the focused fix. Redact private data and secrets from diagnostics.
