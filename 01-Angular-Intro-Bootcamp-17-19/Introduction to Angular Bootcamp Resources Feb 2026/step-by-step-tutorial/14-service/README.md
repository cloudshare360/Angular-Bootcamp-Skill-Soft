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
- `hands-on/src/app/auth/auth.service.ts`
- `hands-on/src/app/login/login.component.ts`

