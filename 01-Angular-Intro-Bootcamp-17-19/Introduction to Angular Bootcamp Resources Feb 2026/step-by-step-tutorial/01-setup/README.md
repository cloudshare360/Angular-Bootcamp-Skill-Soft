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
