# 11 — POST Request

## How to run
```bash
npm run server
ng serve
```
Visit http://localhost:4200/register, submit the form.

## Features covered
- `HttpClient.post()` to `/employees`
- `subscribe({ next, error })`
- Console logging of created record / errors

## What is achieved
Register form now persists new employees to the JSON server.

## Concepts & Theory
`HttpClient.post()` sends data; `.subscribe({ next, error })` handles the response and errors.

## Hands-on
- `code/src/app/register/register.component.ts` (`onSubmit`)
- Run: `cd code && npm install --legacy-peer-deps && npm start`

