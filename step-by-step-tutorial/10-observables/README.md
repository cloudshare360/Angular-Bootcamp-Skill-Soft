# 10 — Observables & Async (Day 02 Part 4)

- Import `CommonModule` in `EmployeesComponent` imports.
- Template:
  ```html
  @for (employee of employees$ | async; track $index) {
    <div>Employee {{ employee.username }} using {{ employee.password }}</div>
  }
  ```
