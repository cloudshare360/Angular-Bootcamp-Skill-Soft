# Command: analyze-versions

## Purpose
Determine Angular versions used across all bootcamps, including nested zip archives.

## Steps
1. Direct projects (skip caches):
   ```
   grep -rl '@angular/core' --include=package.json . | grep -v '.angular/cache'
   ```
   Then grep `"@angular/core":` in each.
2. Zips (single or nested): use the loop in `angular-version-analysis` skill step 2-3.
3. Compile results per indexed folder.

## Output format
- Folder → Angular version(s), e.g. `01-...: 17 (starter: 19)`
- Flag zips without package.json (plain HTML)

## Token optimization
- Use `grep -rho`/loops; do not read files fully
- Cache results; re-run only when context is stale
