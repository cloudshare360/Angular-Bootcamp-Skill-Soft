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
