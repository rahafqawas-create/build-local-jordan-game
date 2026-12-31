#!/usr/bin/env bash
# IT ZONE PLUS Build Local Kit — Automated Check Script
# Run in Replit Shell: bash check.sh
# Or ask Replit Agent to run CHECKS.md in Plan Mode.
set -u
cd "$(dirname "$0")"
fail=0
ok()   { printf '  PASS  %s\n' "$1"; }
bad()  { printf '  FAIL  %s\n' "$1"; fail=1; }

echo "=== IT ZONE PLUS Build Local Check ==="

# 1. Core files in place
for f in replit.md AGENTS.md CHECKS.md docs/spec.md docs/plan.md docs/review-log.md docs/validation.md; do
  [ -f "$f" ] && ok "$f exists" || bad "$f is missing"
done

# 2. Spec is filled, no guesses or placeholders left
if grep -q '\[GUESS\]' docs/spec.md 2>/dev/null; then
  bad "docs/spec.md still has [GUESS] marks"
else
  ok "no [GUESS] left in docs/spec.md"
fi

if grep -qE '^\.\.\.$' docs/spec.md 2>/dev/null; then
  bad "docs/spec.md still has empty placeholder (...) lines"
else
  ok "docs/spec.md placeholder lines are filled"
fi

if grep -rn --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.agents -iE 'TODO|FIXME' docs app src client server 2>/dev/null; then
  bad "TODO or FIXME left in docs or app code (see above)"
else
  ok "no TODO or FIXME markers found"
fi

# 3. No hardcoded secrets in the repo
if grep -rEn --exclude-dir=node_modules --exclude-dir=.git --exclude=".env.example" --exclude="check.sh" --exclude="CHECKS.md" \
  '(sk-[A-Za-z0-9]{10,}|AKIA[0-9A-Z]{12,}|api[_-]?key\s*[:=]\s*["'"'"'][^"'"'"']{8,}|password\s*[:=]\s*["'"'"'][^"'"'"']{4,}|postgres(ql)?://[^[:space:]]+:|BEGIN (RSA|EC|OPENSSH) PRIVATE KEY)' \
  . 2>/dev/null; then
  bad "possible hardcoded secret found (move it to Replit Tools > Secrets)"
else
  ok "no obvious hardcoded secrets found"
fi

if [ -f .env ]; then
  grep -qx '.env' .gitignore 2>/dev/null && ok ".env is ignored by git" || bad ".env exists but is not in .gitignore"
fi
if command -v git >/dev/null 2>&1 && git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  if git ls-files --error-unmatch .env >/dev/null 2>&1; then
    bad ".env is tracked by git — remove it with: git rm --cached .env"
  else
    ok ".env is not tracked by git"
  fi
fi

# 4. App structure check (supports either plain app/ OR Replit fullstack package.json)
if [ -f package.json ]; then
  ok "fullstack/Node app detected (package.json exists)"
elif [ -f app/index.html ]; then
  ok "static web app detected (app/index.html exists)"
  grep -q '<title>' app/index.html && ok "app/index.html has a <title>" || bad "app/index.html is missing <title>"
  grep -qi 'viewport' app/index.html && ok "app/index.html has a mobile viewport tag" || bad "app/index.html is missing mobile viewport meta tag"
  if [ -f app/style.css ]; then
    grep -q 'style.css' app/index.html && ok "app/index.html loads style.css" || bad "app/index.html does not load style.css"
  fi
  if [ -f app/app.js ]; then
    grep -q 'app.js' app/index.html && ok "app/index.html loads app.js" || bad "app/index.html does not load app.js"
    if command -v node >/dev/null 2>&1; then
      node --check app/app.js 2>/dev/null && ok "app/app.js has no syntax errors" || bad "app/app.js has a syntax error (run: node --check app/app.js)"
    fi
  fi
  if grep -oE 'href="[^"#]+"' app/index.html | grep -vE 'https?://|mailto:|tel:|data:' | sed 's/href="//;s/"$//' | while read -r l; do [ -e "app/$l" ] || echo "$l"; done | grep -q .; then
    bad "a local link in app/index.html points to a missing file"
  else
    ok "local links in app/index.html resolve"
  fi
else
  bad "no app entry found (expected app/index.html or package.json)"
fi

echo
if [ "$fail" -eq 0 ]; then
  echo "GREEN for these automated checks only. Follow CHECKS.md and docs/security.md for the current stage; this does not prove gameplay or publishing readiness."
else
  echo "RED. Fix the FAIL lines above, then run: bash check.sh"
  exit 1
fi
