# Publish Your Live Link on Replit

Build Local requires a **live working link** that anyone (real users in Jordan and competition judges) can open on a phone or laptop without logging into your Replit account.

> **Important:** The preview link inside your Replit editor often stops running when you close your tab. **Always publish a real Deployment** before testing with real users or submitting!

---

## Step 1: Run Your Pre-Publish Checks First

In Replit Agent (**Plan Mode**), run:
> `Use the launch skill, then the ship-check skill. Report every item in CHECKS.md and docs/security.md as PASS or FAIL. Do not fix anything yet.`

Fix any **FAIL** or **RISK** lines required for initial publication before publishing. Follow the stage rules in CHECKS.md: live-link, real-user and final video evidence that cannot exist yet stays Pending and must be verified later. Do not invite testers before the post-publish checks pass.

---

## Step 2: Check Your Secrets (If You Use API Keys or a Database)

1. Open **Tools > Secrets** inside Replit.
2. Put every API key, token, or password there — **never** inside `app/`, `src/`, `docs/`, or chat prompts.
3. When publishing, make sure the required Secrets are synced/available to your **Production Deployment** (Replit asks you to review deployment secrets during setup).

---

## Step 3: Publish Directly Inside Replit

1. Click the **Deploy** (or **Publish**) button at the top-right of your Replit workspace.
2. Choose the deployment type that matches your project:
   - **Static Deployment:** Best if your app/game is plain HTML/CSS/JS (e.g., the `app/` folder) or a frontend-only Vite build with no backend server. Set the **Public Directory** to `app` (or `dist` if using Vite). Fastest and cheapest!
   - **Server-capable deployment:** This game requires Node.js/Express, Socket.IO and Replit PostgreSQL. Do not choose Static Deployment for the shared game or assume Autoscale is suitable. Verify current Replit hosting options, persistent Socket.IO connectivity/reconnects, instance behavior, database/Secrets availability and costs with the team before selection. If more than one instance is possible, verify shared-world synchronization or agree a suitable architecture. No paid deployment without explicit approval.
3. Click **Deploy / Publish** and wait until the status turns green and gives you a public URL (`https://your-app-name.replit.app`).

---

## Step 4: Test Like a Judge (Do Not Skip!)

1. Copy your published `.replit.app` URL.
2. Paste it into a **WhatsApp chat with yourself** to verify the preview card (title, description, image) looks clean.
3. Open the link on your **phone in a private/incognito tab** (with mobile data or Wi-Fi, NOT signed into Replit).
4. Verify the live URL on independent phone and desktop clients, including mobile landscape input, two-client presence, reconnect and one complete challenge plus account/purchase flows. Only invite real testers once required post-publish checks pass.
5. If anything breaks or shows an empty page, check the **Deployment Logs** in Replit and use the `debug` skill.

---

## Step 5: Updating Your Live Link After User Feedback

Whenever you finish a new set of fixes from `docs/review-log.md`:
1. Test the change in Replit Preview first.
2. Open the **Deployments** pane and click **Redeploy** (updates the **same** live URL — never create a brand-new URL right before submission!).
3. Re-test on your phone in incognito mode.
