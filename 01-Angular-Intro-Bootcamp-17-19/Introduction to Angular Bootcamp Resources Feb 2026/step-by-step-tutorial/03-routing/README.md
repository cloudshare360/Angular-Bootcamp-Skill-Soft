# 03 — Routing

## How to run
```bash
ng serve
```
Visit http://localhost:4200/ and http://localhost:4200/home.

## Features covered
- `app.routes.ts` with `Routes` array
- Default redirect path `'' -> '/home'`
- Standalone routing (no AppModule)

## What is achieved
True client-side routing: navigating to `/home` renders `HomeComponent`; `/` redirects to home.
