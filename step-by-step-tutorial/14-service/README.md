# 14 — AuthService (Day 02 Part 8, optional)

```bash
ng generate service auth
```

Create `AuthService` (`@Injectable({providedIn:'root'})`) with `login()` returning
`Observable<boolean>` via `Subject`. Inject it into `LoginComponent` and call
`auth.login(...)`; navigate on result. See `hands-on/src/app/auth/auth.service.ts`.
