# 09 — API Calls

## How to run
```bash
npm run server   # json-server on :4201
ng serve         # Angular on :4200
```
Visit http://localhost:4200/employees.

## Features covered
- `provideHttpClient()` in `app.config.ts`
- `HttpClient` injection + `HttpClient.get()`
- `EmployeesComponent` route + nav link

## What is achieved
Employees fetched from the JSON server and rendered in the app.

## Concepts & Theory
`provideHttpClient()` enables HTTP. `HttpClient.get()` returns an `Observable`. Components inject `HttpClient` and call endpoints in `ngOnInit`.

## Hands-on
- `hands-on/src/app/app.config.ts`
- `hands-on/src/app/employees/employees.component.ts`

