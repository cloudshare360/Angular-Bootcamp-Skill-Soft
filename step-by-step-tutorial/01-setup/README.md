# 01 — Setup (Day 01 Part 1)

```bash
npm install -g @angular/cli@19.0.0
ng new skills19 --skip-tests --skip-git --style=css
cd skills19
ng serve -o
```

- Answer N to SSR questions.
- Keep only `<h1>Hello, {{ title() }}</h1>` and `<router-outlet />` in `app.component.html`.
- Make `title` a signal: `title = signal('skills19');` (import `signal` from `@angular/core`).
