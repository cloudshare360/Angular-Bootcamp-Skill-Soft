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

## Concepts & Theory
Angular Router maps paths to components via `Routes`. `redirectTo` + `pathMatch: 'full'` handles the default route. Standalone apps configure routes via `provideRouter`.

## Hands-on
- `code/src/app/app.routes.ts`
- `code/src/app/app.config.ts` (provideRouter)
- Run: `cd code && npm install --legacy-peer-deps && npm start`

