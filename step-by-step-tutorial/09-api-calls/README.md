# 09 — API Calls (Day 02 Part 3)

```bash
ng g c employees
```

- Add route `employees` → `EmployeesComponent`.
- In `app.config.ts` add `provideHttpClient()` to providers.
- In `employees.component.ts` inject `HttpClient` and set:
  ```ts
  employees$ = this.http.get<Employee[]>('http://localhost:4201/employees');
  ```
  in `ngOnInit()`.
