# 06 — Reactive Register Form (Day 01 Part 6)

```bash
ng g c register
```

- Add route `register` → `RegisterComponent`.
- In `register.component.ts`:
  ```ts
  registerForm = new FormGroup({
    userName: new FormControl(),
    password: new FormControl()
  });
  ```
  Import `FormGroup, FormControl, ReactiveFormsModule` from `@angular/forms`.
- Bind in template: `[formGroup]="registerForm" (ngSubmit)="onSubmit()"` and
  `formControlName="userName"` / `"password"`.
- Log values in `onSubmit()`.
