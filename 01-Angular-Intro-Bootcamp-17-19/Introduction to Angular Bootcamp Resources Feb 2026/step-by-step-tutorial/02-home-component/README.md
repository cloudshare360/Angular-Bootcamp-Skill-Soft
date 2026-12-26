# 02 — Home Component

## How to run
```bash
cd skills19
ng g c home
ng serve
```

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

