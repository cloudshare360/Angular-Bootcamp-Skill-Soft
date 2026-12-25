# Skill: git-operations

## Description
Git commit and push operations for this repository.

## Repository
- Remote: https://github.com/cloudshare360/Angular-Bootcamp-Skill-Soft.git
- Branch: main

## Commands
- Stage all: `git add -A`
- Commit: `git commit -m "<message>"`
- Push: `git push origin main`
- Status: `git status --short`

## Rules
- Never commit unless explicitly asked by user
- Check `git status` before committing
- Pull with `--allow-unrelated-histories` if remote has divergent history

## Token optimization
- One bash call: `git add -A && git commit -m "..." && git push origin main`
