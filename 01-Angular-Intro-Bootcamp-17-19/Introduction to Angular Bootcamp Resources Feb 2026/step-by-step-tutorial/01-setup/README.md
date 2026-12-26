# 01 — Setup

## How to run
```bash
npm install -g @angular/cli@19.0.0
ng new skills19 --skip-tests --skip-git --style=css
cd skills19
ng serve -o
```
Open http://localhost:4200.

## Features covered
- Angular 19 standalone app scaffolding
- Signal-based `title` property
- Template interpolation `{{ title() }}`

## What is achieved
A running standalone Angular 19 app with a simplified `app.component.html` (only `<h1>` and `<router-outlet />`) and a signal-driven title.

## Concepts & Theory
Angular 19 ships standalone components by default. `signal()` creates reactive state; reading a signal in a template needs `()`.

## Hands-on
- `code/src/main.ts` — bootstrapApplication
- `code/src/app/app.component.ts` — `title = 'skills19'` signal
- `code/src/index.html` — `<app-root>`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

