# 06 — Reactive Forms

## How to run
```bash
ng g c register
ng serve
```
Visit http://localhost:4200/register.

## Features covered
- `FormGroup` / `FormControl`
- `ReactiveFormsModule` in standalone component
- Template bindings `[formGroup]`, `(ngSubmit)`, `formControlName`
- Submit handler logging form values

## What is achieved
A working reactive register form wired to the component's form group.

## Concepts & Theory
Reactive forms use `FormGroup`/`FormControl` with `ReactiveFormsModule`. Binding: `[formGroup]`, `(ngSubmit)`, `formControlName`. Value access via `this.registerForm.value`.

## Hands-on
- `code/src/app/register/register.component.ts`
- `code/src/app/register/register.component.html`
- Run: `cd code && npm install --legacy-peer-deps && npm start`

