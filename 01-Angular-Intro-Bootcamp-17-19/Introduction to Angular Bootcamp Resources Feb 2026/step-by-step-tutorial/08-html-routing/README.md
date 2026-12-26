# 08 — HTML & Complete Routing

## How to run
```bash
ng serve
```

## Features covered
- `routerLink` instead of physical `<a href>`
- `RouterModule` imported in components
- Nav styling in `styles.css`

## What is achieved
SPA navigation without full page reloads; styled nav bar across home/register/login.

## Concepts & Theory
`routerLink` performs client-side navigation without full reloads. Components using `routerLink` must import `RouterModule`. Nav styling lives in `styles.css`.

## Hands-on
- `code/src/app/app.component.html` (nav + routerLink)
- `code/src/app/app.component.css`
- `code/src/app/home/home.component.html`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

