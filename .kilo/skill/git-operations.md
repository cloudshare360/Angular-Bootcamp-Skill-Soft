# Skill: git-operations

## Description
Git commit and push operations for this repository.

## Repository
- Remote: https://github.com/cloudshare360/Angular-Bootcamp-Skill-Soft.git
- Branch: main
- Default protocol: HTTPS (gh auth as cloudshare360)

## Verified workflow (used successfully)
1. Ensure git identity: `git config --global user.name/user.email` (already set)
2. Stage: `git add -A`
3. Commit: `git commit -m "<message>"`
4. Push: `git push origin main`
5. If remote diverged (unrelated histories): `git pull origin main --allow-unrelated-histories --no-rebase --no-edit` then push

## Rules
- Never commit unless explicitly asked by user
- Check `git status --short` before committing
- Use `git add -A` for renames (git auto-detects renames by content)
- Avoid committing secrets; do not commit `.DS_Store` where possible
- Verify push output ("Everything up-to-date" means already pushed)

## Token optimization
- Single call for commit+push: `git add -A && git commit -m "..." && git push origin main`
- Check `git status`/`git log` in one command when unsure
