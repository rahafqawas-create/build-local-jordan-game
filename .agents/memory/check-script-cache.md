---
name: check.sh secret scan false alarm
description: Why bash check.sh can report a hardcoded secret in a Replit workspace, and how to check project files only.
---
`bash check.sh` scans every folder, including the platform's untracked `.cache/`, which holds environment snapshots. A secret FAIL that points only at `.cache/` is not a project leak.

**Why:** the script excludes only `.git` and `node_modules`; weakening the check is not allowed by the repo rules.

**How to apply:** run it on a temporary copy of tracked plus new non-ignored files, and report both results. Filter the output so matched values are not echoed.
