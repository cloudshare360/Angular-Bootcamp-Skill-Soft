# 10 — Observables & Async

## How to run
```bash
ng serve
```
Visit http://localhost:4200/employees.

## Features covered
- `Observable<any>` property
- `async` pipe in template
- `@for ... track $index` native control flow

## What is achieved
Employee list rendered reactively from the HTTP observable.

## Concepts & Theory
Observables represent async streams. The `async` pipe subscribes/unsubscribes automatically. `@for ... track $index` renders lists with native control flow.

## Hands-on
- `code/src/app/employees/employees.component.html`
- `code/src/app/employees/employees.component.ts`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

