---
name: postgres
description: Design simple tables, write safe parameterized queries, and connect to Replit Built-in PostgreSQL (or hosted Postgres). Use only when docs/spec.md explicitly needs saved data shared across users.
---

# Postgres (Replit Built-in Database Rules)

## Choosing
- First confirm Section 4 of `docs/spec.md` genuinely needs saved shared data. If not (e.g., single-player game or personal calculator), use browser `localStorage` instead!
- When shared data IS needed on Replit, prefer **Replit Built-in PostgreSQL** (automatically configured via `DATABASE_URL` in Replit Secrets — fastest setup for a 2-week sprint).

## Designing Tables (Keep It Tiny!)
1. One table per real thing in `docs/spec.md` (usually 1–3 tables for simple projects; this game may require additional minimal session and transaction-integrity tables, subject to schema approval). Plain lowercase plural names: `events`, `checkins`, `route_reports`.
2. Every table has `id`, `created_at`, and (if editable) `updated_at`.
3. Store money (if any) as integer smallest units (fils/piastres), never floats.
4. Link related tables with foreign keys and add `NOT NULL` + basic value checks in SQL, not just in UI code.

## Schema Changes & Safety
1. Keep schema/migration SQL in a repo file (e.g., `db/schema.sql` or Drizzle/Prisma migrations) so the setup is repeatable.
2. Never drop a table or delete all rows without telling the team what will be lost and getting a clear yes.
3. **Always use parameterized queries** (`$1`, `$2` or an ORM like Drizzle). Never glue user input directly into SQL strings (prevents SQL injection).
4. Keep `DATABASE_URL` strictly on the server via **Replit Tools > Secrets** — never expose it to browser code.
5. Seed only fake Jordanian test data while building — never real student/customer records.

## Before You Say Done
1. Explain each table to the team in 1 plain line (what it stores).
2. Run the main create + read action end-to-end in Replit Preview, refresh the page, and confirm the saved record stays there.

## Game progress
Confirm database availability first. Save only approved private account, session, avatar and integer-fils balance data plus minimal technical records for transaction integrity. No persistent basket, purchased-item ownership, XP, level or other gameplay progression in P0. Never write per-frame positions, rotations or animations. Use parameterized transactions with ownership checks, nonnegative balances and unique reward claims. Verify concurrent retries cannot pay twice or overspend.
