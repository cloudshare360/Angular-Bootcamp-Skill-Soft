# Skill: angular-version-analysis

## Description
Determine the Angular version used anywhere in the workspace by reading `package.json` or extracting `package.json` from `.zip` archives (including nested zips).

## Trigger
User asks about Angular versions, compatibility, which bootcamp uses which version, or needs to verify a version before using version-specific syntax.

## Robust procedure
1. Direct projects (skip caches):
   ```
   grep -rl '@angular/core' --include=package.json . | grep -v '.angular/cache'
   ```
   Then grep `"@angular/core":` in each.
2. Single-level zips:
   ```
   for z in $(find . -name '*.zip'); do
     printf '%s => ' "$z"
     unzip -p "$z" '*/package.json' 2>/dev/null | grep -o '"@angular/core": "[^"]*"' | head -1
     echo
   done
   ```
3. Nested zips (a zip containing zips, e.g. Day01.zip → skills-d1-p1.zip): unzip to a temp dir and re-run step 2 on inner zips.
4. Map folder → version(s). If a zip has no package.json (plain HTML/CSS), note "plain HTML".

## Verified results (cache — re-verify on change)
- `01-Angular-Intro-Bootcamp-17-19`
  - extracted projects: `skills-d1-p1/p8` → 17; `skills19_starter` → 19
  - `Archive/2025/Sep/Code files/Day01.zip`, `Day02.zip`: inner `skills-d1-p1/p8` → 17 (HTML zips are plain HTML)
  - `Archive/2025/Sep/Code files/skills19_starter.zip` → 19
- `02-Angular18-Copilot-Bootcamp`: all 5 apps (`ng-app-01..06`) → 18.2.0
- `03-Angular-AI-Bootcamp-17-21`
  - `code-d1`: `skills-d1-p1/p8` → 17
  - `code-d2`: `skills21-d1-p2/p4/p5` → 21.2.0
  - `code-d3`: `skills21-d2-p02/p03` → 21.2.0

## Snippet folders (no package.json — not runnable projects)
Some folders contain only component/snippet files (no `package.json`/`angular.json`). Treat as code fragments, not versioned projects:
- `01-.../Introduction to Angular Bootcamp Resources Feb 2026/Day01/`
  - `app-d1-p3`, `app-d1-p6`, `src-d1-p2`, `HTML` → snippet folders (no package.json)
  - `skills-d1-p1`, `skills-d1-p8` → full Angular 17 CLI projects
- `01-.../Introduction to Angular Bootcamp Resources Feb 2026/Day02/`
  - `app-d2-p1..p7` → snippet folders (no package.json); day context is Angular 17 (Day02 NG19 Intro.pdf)

## Token optimization
- Use `grep -rho`/loop over zips; never read each file fully
- Return cached results when files unchanged; re-run only on invalidation
- Reference versions by path, not full tree
