# 02 — Home Component

## How to run
```bash
cd code
npm install --legacy-peer-deps
ng g c home
npm run server     # terminal 1 — json-server on :4201
npm start          # terminal 2 — Angular on :4200
```
Open http://localhost:4200.

## Features covered
- Generating a standalone component with `ng g c`
- Importing `HomeComponent` into `AppComponent`
- Copying legacy HTML/CSS and static assets (`chart.gif`) into `public/`

## What is achieved
A home page that renders the original HTML layout, logo, and styles inside the new Angular 19 app.

## Concepts & Theory
Components are TypeScript classes with `@Component` (selector, templateUrl, styleUrls). `ng g c` scaffolds them. Static assets go in `public/`.

## Hands-on
- `code/src/app/home/home.component.ts`
- `code/src/app/home/home.component.html`
- `code/public/chart.gif`
- Run: `cd code && npm install --legacy-peer-deps && npm start`
