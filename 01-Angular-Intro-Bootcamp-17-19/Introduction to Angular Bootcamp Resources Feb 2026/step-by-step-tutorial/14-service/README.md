# 14 — AuthService

## How to run
```bash
ng generate service auth
npm run server
ng serve
```

## Features covered
- `@Injectable({ providedIn: 'root' })` singleton service
- `HttpClient` injected into service
- `Subject` + `Observable<boolean>` for async login result

## What is achieved
Login logic extracted into a reusable `AuthService`; `LoginComponent` delegates to it.

## Concepts & Theory
Services are `@Injectable({ providedIn: 'root' })` singletons. `HttpClient` is injected; `Subject`/`Observable` expose async results.

## Hands-on
- `code/src/app/auth/auth.service.ts`
- `code/src/app/login/login.component.ts`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

