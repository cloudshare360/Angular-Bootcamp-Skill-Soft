# 03 — Routing (Day 01 Part 3)

Edit `src/app/app.routes.ts`:

```ts
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent }
];
```

Remove `<app-home>` from `app.component.html`; keep only `<router-outlet />`.
Visit `/home`.
