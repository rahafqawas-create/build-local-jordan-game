---
name: ship-check
description: Run every pre-submission check in CHECKS.md, bash check.sh, and docs/security.md before publishing to real users or submitting to Build Local on January 11. Use whenever asked to check, ship, deploy, publish, or submit.
---

# Ship Check (Build Local Pre-Publish & Pre-Submission Gate)

1. If the `launch` skill has not been run yet, mention that it should run before final submission.
2. Identify the stage (initial pre-publish, post-publish verification, final release, or final submission). Go through **every single line** of `CHECKS.md` and report PASS/FAIL for required checks and Pending for evidence not yet possible at that stage. Pending is not a pass; every required final check must pass before submission. If shell access is available, also run `bash check.sh` and report the exact output; its static checks do not prove gameplay readiness.
3. Go through **every single line** of `docs/security.md` and report each one as **OK** or **RISK**, with one plain sentence on why.
4. Check `docs/review-log.md` for any open **"Must Fix Now (Broken)"** items and check `docs/validation.md` for real tester progress.
5. **Do not edit code yet.** List all **FAIL** and **RISK** items, most serious first.
6. Ask the team which item to fix first (one small fix at a time — never weaken or delete a check to make it pass).
7. When all checks required at the current stage are PASS / OK, report that stage explicitly. Guide the team to approved publishing/redeploying, post-publish independent device checks before recruitment, real tester validation, and demo-pitch in order. Only report final submission GREEN after the video and every remaining final check pass.
