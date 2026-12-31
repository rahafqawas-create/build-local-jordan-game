---
name: frontend
description: "Build or change what the user sees and clicks: pages, forms, buttons, lists, and interactive states. Use for any UI task in app/ or a Replit frontend folder."
---

# Frontend

## Defaults
1. Start with plain HTML, CSS, and JavaScript in `app/` unless `docs/spec.md` clearly requires a fullstack Replit app (shared database or server routes).
2. Do not install a new library for something the browser already does cleanly (dates, form checks, simple animations, audio beeps, `localStorage`).
3. Use semantic HTML: `<button>` for actions, `<a>` for links, `<label>` on every input, proper heading order (one `<h1>` per screen).

## Every Screen Has Four States
Build all four for ordinary screens and applicable flows, not just the happy path. The continuous gameplay canvas/HUD uses relevant loading, error and recovery feedback rather than forcing four states on every individual gameplay control; follow game-development:
1. **Empty:** Nothing here yet, plus a clear hint on what to do first.
2. **Loading:** Clear visual indicator while data loads or submits.
3. **Error:** Explains what went wrong in plain words (matching the product's language) and how to retry — never a raw technical code.
4. **Done:** Clear confirmation of the result, plus the obvious next button.

## Forms & Controls
1. Validate input in the browser for instant feedback, and always validate again on the server if a backend exists.
2. Put helpful error messages right next to the field (e.g., *"أدخل رقم هاتف من 10 خانات"* / *"Enter a 10-digit phone number"*), never just *"Invalid"*.
3. Disable submit buttons while sending so double-taps never create duplicate entries.
4. Never ask the user for information `docs/spec.md` does not need.

## Before You Say Done
1. Check mobile widths from the `responsive` skill (especially **360px** and **390px**).
2. Test basic keyboard navigation (Tab, Enter, Escape).
3. Verify the browser console has zero red errors.
4. Give the team the exact 30-second test steps for Replit Preview.
