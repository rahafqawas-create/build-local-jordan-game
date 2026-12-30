---
name: launch
description: "Make the published Replit link look real, polished, and trustworthy on WhatsApp, LinkedIn, and mobile browsers: page title, meta description, Open Graph share preview, favicon, language/dir attributes, and friendly 404/error state. Use before first public user testing and before final submission."
---

# Launch (Pre-Publish Polish for Replit & WhatsApp Sharing)

Run this before publishing to real testers (Milestone 2) and before `ship-check` (Milestone 3).

1. Every page has a clean `<title>` (under 60 characters: product/game name + what it does) and `<meta name="description">` (one clear sentence under 155 characters).
2. **WhatsApp / Social Share Preview** (critical in Jordan when sharing your `.replit.app` link in groups!):
   - Add `og:title`, `og:description`, and `og:type="website"`.
   - Add `og:image` (1200×630px clean preview graphic with the product/game name readable at small size) and `og:url` using the full published `https://...replit.app` URL once live.
3. **Tab Icon:** Add a simple `favicon.svg` or `favicon.png` and link it in `<head>`.
4. **Language & Direction:** Verify `<html lang="ar" dir="rtl">` for Arabic pages (or `<html lang="en" dir="ltr">` for English) and `<meta name="viewport" content="width=device-width, initial-scale=1">`.
5. **Friendly 404 / Missing Page:** Ensure bad URLs show a clean friendly page or message with a button back to Home (never a raw server stack trace).
6. **Links & Alt Text:** Check that every link resolves and every meaningful image has helpful `alt` text.
7. **Clean Footer / Credit (Optional):** Keep a lightweight credit if appropriate (e.g., built for Build Local / IT ZONE PLUS) without cluttering the first screen.

## Before You Say Done
1. List every file you added or changed.
2. Tell the team to publish/redeploy on Replit (`docs/deploy.md`), paste the live `.replit.app` URL into a **WhatsApp chat with themselves** to verify the preview card, and open it in an **incognito mobile browser**.
