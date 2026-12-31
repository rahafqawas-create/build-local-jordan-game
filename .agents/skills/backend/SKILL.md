---
name: backend
description: "Anything that runs on a Replit server: saving shared data, simple auth/PIN checks, calling external APIs or AI models with secret keys, or webhooks. Use only when docs/spec.md explicitly requires a server."
---

# Backend (Replit Server Safety Rules)

Only add a backend if Section 4 of `docs/spec.md` explicitly requires shared saved data, user accounts, or secret API calls. Otherwise stay static!

## Before You Build
1. Name the exact data fields `docs/spec.md` needs. Store nothing extra.
2. Name who may do what (visitor, organizer with PIN, signed-in user) and write it in `docs/plan.md` before coding.
3. Keep it minimal — prefer Replit's built-in tools (Replit Built-in PostgreSQL, Replit Secrets) over complex third-party setups during a 2-week sprint.

## Rules for Every Server Route or Endpoint
1. **Check who is asking:** If an action belongs to an organizer or signed-in user, verify authorization on the server every single time (never trust browser-only checks).
2. **Check ownership:** Users may only view or edit records they are allowed to touch.
3. **Validate all input:** Check type, length, and allowed values on the server. Reject bad input with a clear, plain message (400 status), never a crash.
4. **Secrets stay in Replit Secrets:** Read API keys, passwords, and `DATABASE_URL` from `process.env` / `os.environ` via **Replit Tools > Secrets**. Never hardcode them, never send them to the browser, never print them in logs.
5. **Safe errors:** Log technical details on the server, return a plain friendly message to the user. Never expose stack traces.
6. **Rate limit abuse-prone routes:** Anything that writes to a database openly or calls a paid AI/external API MUST have a simple rate limit (e.g., max 5 requests per minute per IP) so nobody spams your app or drains credits during Demo Day.

## Personal Data & Testing
1. Never put real phone numbers, emails, or student IDs in code, seed scripts, or AI chat. Use fake Jordanian test data while building.
2. If you ever add payments in a later version, use a hosted provider checkout page — never touch card numbers yourself.

## Before You Say Done
1. Test the route with bad/empty input and confirm it returns a clean plain error (not a 500 crash).
2. Test protected actions without authorization and confirm they are refused.
3. Tell the team in 2 sentences how to test the flow in Replit Preview.

## Approved multiplayer
- Follow the approved same-origin Express server-side session design in the spec: PostgreSQL session store, opaque HttpOnly/Secure/SameSite cookie, session rotation, expiry, logout invalidation, CSRF protection and login rate limits. Hash passwords with Argon2id or scrypt if unavailable; exact dependencies and parameters require approval. Authenticate Socket.IO connections/reconnects and protected actions against the session; check ownership per action. Never broadcast emails or secrets.
- Validate message types, size, values, movement bounds and frequency. Limit live updates separately from abuse-prone routes. Remove stale players on leave and prevent duplicate presence on reconnect.
- Keep movement and animations transient. Isolate each player's challenges and conversations. Derive eligible rewards, prices and affordability on the server. Reject forged results, duplicate claims and invalid purchases. Test with two clients.
