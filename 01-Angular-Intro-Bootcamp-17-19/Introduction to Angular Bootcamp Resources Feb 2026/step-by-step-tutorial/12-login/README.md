# 12 — Login

## How to run
```bash
ng g c login --skip-tests -s
ng serve
```
Visit http://localhost:4200/login.

## Features covered
- New `LoginComponent` with `ReactiveFormsModule`
- `/login` route and nav link
- Login form (userName, password)

## What is achieved
A login form mirroring register, ready for credential checking.

## Concepts & Theory
A login form mirrors register but posts nothing; it validates credentials. Standalone component with `ReactiveFormsModule`.

## Hands-on
- `code/src/app/login/login.component.ts`
- `code/src/app/login/login.component.html`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

