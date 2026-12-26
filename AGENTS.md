# Workspace Context — Angular Bootcamps Skillsoft

## Purpose
Repository of Angular bootcamp resources organized by learning order. Not a production app — reference material for learning Angular across versions.

## Folder layout (learning order)
| Index | Folder | Angular | Focus |
|---|---|---|---|
| 01 | `01-Angular-Intro-Bootcamp-17-19` | 17 / 19 | Angular fundamentals (Jan 2025 + Feb 2026) |
| 02 | `02-Angular18-Copilot-Bootcamp` | 18 | GitHub Copilot + Angular |
| 03 | `03-Angular-AI-Bootcamp-17-21` | 17 / 21 | Angular + AI (code-d1=17, code-d2/d3=21) |

### 01 Feb 2026 sub-structure
`Introduction to Angular Bootcamp Resources Feb 2026/`
- `Day01/`: `skills-d1-p1`, `skills-d1-p8` = Angular 17 CLI projects; `app-d1-p3`, `app-d1-p6`, `src-d1-p2`, `HTML` = snippet folders (no package.json)
- `Day02/`: `app-d2-p1..p7` = snippet folders (no package.json); day context Angular 17 (`Day02 NG19 Intro.pdf`)
- `skills19_starter/` = Angular 19 CLI project

## Tech stack
- Angular CLI projects (standalone components, signals, native control flow `@if/@for/@switch`)
- TypeScript strict mode
- Resources distributed as `.zip`, `.pdf`, `package.json`, `angular.json`
- AI bootcamp `Assets/`: SPEC.md, copilot-instructions.md, llms*.txt

## Coding conventions (when writing Angular code)
- Standalone components, `input()`/`output()`, `computed()`, `ChangeDetectionStrategy.OnPush`
- Signals for state, `inject()` over constructor injection
- Native control flow, not `*ngIf`/`*ngFor`
- Reactive forms, `class`/`style` bindings (no `ngClass`/`ngStyle`)
- `NgOptimizedImage` for static images, AXE/WCAG AA accessible

## Agentic development rules
- Prefer reading existing files before editing; mimic existing conventions.
- Minimize comments; concise, technical output.
- Verify Angular version from `package.json` before suggesting version-specific syntax.
- Do not commit unless explicitly asked.
