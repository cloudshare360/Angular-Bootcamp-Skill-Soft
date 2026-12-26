# 07 — Validation

## How to run
```bash
ng serve
```
Visit http://localhost:4200/register.

## Features covered
- `Validators.required` on controls
- Disabling submit until valid: `[disabled]="!registerForm.valid"`
- `@if` control flow to show "Invalid" only when touched and invalid

## What is achieved
Client-side form validation with inline error messages using Angular 19 native control flow.

## Concepts & Theory
`Validators.required` enforces rules. Form status: `valid`, `pristine`/`dirty`, `touched`/`untouched`. Angular 19 native `@if` replaces `*ngIf`.

## Hands-on
- `code/src/app/register/register.component.html` (`@if` blocks)
- `code/src/app/register/register.component.ts`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

