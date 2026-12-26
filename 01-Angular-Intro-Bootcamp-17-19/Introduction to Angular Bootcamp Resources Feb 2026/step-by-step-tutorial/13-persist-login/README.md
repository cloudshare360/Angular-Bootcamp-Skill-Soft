# 13 — Persist Login

## How to run
```bash
npm run server
ng serve
```
Visit http://localhost:4200/login with Axle / 1234.

## Features covered
- Query params: `?username=...`
- Credential matching against employees
- `localStorage.setItem('validuser', ...)`
- Redirect on success/failure via `Router`

## What is achieved
Successful login persists the user and redirects to home; invalid stays on login.

## Concepts & Theory
Query params filter JSON Server (`?username=...`). Compare returned user. Persist via `localStorage.setItem`. Redirect with `Router.navigateByUrl`.

## Hands-on
- `code/src/app/login/login.component.ts`
- `code/src/app/auth/auth.service.ts`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

