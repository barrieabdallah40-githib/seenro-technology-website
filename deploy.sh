#!/data/data/com.termux/files/usr/bin/bash
set -Eeuo pipefail

EXPECTED_BRANCH="deploy/seenro-latest-website"
EXPECTED_REMOTE="https://github.com/barrieabdallah40-githib/seenro-technology-website.git"

cd "$(dirname "$0")"

echo "===== SEENRO DEPLOYMENT ====="

BRANCH="$(git branch --show-current)"
REMOTE="$(git remote get-url origin)"

if [[ "$BRANCH" != "$EXPECTED_BRANCH" ]]; then
  echo "STOP: Unexpected branch: $BRANCH"
  exit 1
fi

if [[ "$REMOTE" != "$EXPECTED_REMOTE" ]]; then
  echo "STOP: Unexpected Git remote."
  exit 1
fi

echo
echo "===== PRODUCTION BUILD ====="
npx next build --webpack

echo
echo "===== CHECKING CHANGES ====="
git diff --check

git add -u
git add -- deploy.sh

if git diff --cached --quiet; then
  echo "No source changes to commit."
  exit 0
fi

echo
echo "===== FILES TO BE COMMITTED ====="
git diff --cached --name-only

echo
echo "===== CHANGE SUMMARY ====="
git diff --cached --stat

echo
read -r -p "Commit and push these changes? Type YES: " CONFIRM

if [[ "$CONFIRM" != "YES" ]]; then
  echo "Cancelled. No commit or push performed."
  exit 0
fi

read -r -p "Commit message: " MESSAGE

if [[ -z "$MESSAGE" ]]; then
  echo "STOP: Commit message cannot be empty."
  exit 1
fi

git commit -m "$MESSAGE"
git push origin "$EXPECTED_BRANCH"

echo
echo "===== PUSH COMPLETED ====="
git status --short
echo "Check Vercel for deployment status."
