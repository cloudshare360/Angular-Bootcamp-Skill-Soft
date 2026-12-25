# Skill: angular-version-analysis

## Description
Determine the Angular version used in any part of the workspace by reading package.json or extracting zip contents.

## Usage
Trigger when user asks about Angular versions, compatibility, or which bootcamp uses which version.

## Steps
1. Run `grep -rho '"@angular/core": "[^"]*"' . --include=package.json | grep -v cache | sort -u`
2. For zips: `unzip -p <zip> "*/package.json" | grep '"@angular/core"'`
3. Map folder → version(s)

## Known results (cached)
- 01-Angular-Intro-Bootcamp-17-19: 17 (starter: 19)
- 02-Angular18-Copilot-Bootcamp: 18
- 03-Angular-AI-Bootcamp-17-21: code-d1=17, code-d2/d3=21

## Token optimization
- Return cached results when available; re-grep only if files changed
