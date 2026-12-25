# Command: next-step

## Purpose
Recommend the next bootcamp to study based on learning order index.

## Steps
1. Read AGENTS.md folder layout table
2. Identify current index (user-provided or inferred)
3. Return next index folder + focus + Angular version

## Output
- "Next: 02-Angular18-Copilot-Bootcamp — Angular 18 — GitHub Copilot + Angular"
- Include version-specific note if relevant

## Token optimization
- Read AGENTS.md once; cache the order table
