# Skill: content-organization

## Description
Organize bootcamp resources into a clear learning structure with indexed folder names and an updated README/AGENTS.md.

## Trigger
User asks to reorganize, rename folders, add index prefixes, or document structure.

## Naming convention
`<index>-<short-name>-<angular-versions>`
- Index = learning order (01, 02, 03)
- Short name = recognizable, < ~50 chars
- Versions = hyphen-joined major versions (e.g., 17-19, 17-21)

## Current layout
- `01-Angular-Intro-Bootcamp-17-19` — fundamentals (17/19)
- `02-Angular18-Copilot-Bootcamp` — Copilot + Angular 18
- `03-Angular-AI-Bootcamp-17-21` — AI + Angular 17→21

## Procedure
1. `ls -d [0-9]*` to list indexed top-level folders
2. Rename with `mv` (git auto-detects renames on commit)
3. Update README table paths to match new names (use a small Python replace script)
4. Commit + push via `git-operations` skill
5. Verify: `git log --oneline -1`, `git status`

## Token optimization
- One `mv` call per folder; one script to bulk-update README
- Avoid rewriting whole files; use targeted edits
