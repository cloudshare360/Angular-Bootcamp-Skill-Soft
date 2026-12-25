# Command: analyze-versions

## Purpose
Analyze Angular versions used across all bootcamps in the workspace.

## Steps
1. Grep `package.json` files for `"@angular/core":` (exclude `.angular/cache`)
2. For `.zip` archives, extract and check `package.json` inside
3. Compile results per bootcamp folder

## Output format
- Folder → Angular version(s)
- Flag any folder needing version verification

## Token optimization
- Use `grep -rho` on package.json; do not read each file fully
- Cache prior results; only re-run on context invalidation
