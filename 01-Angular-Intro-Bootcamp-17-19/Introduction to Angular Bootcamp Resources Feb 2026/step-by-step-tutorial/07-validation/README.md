# 07 — Validation (Day 02 Part 1)

- Add `Validators` to controls: `new FormControl('', [Validators.required])`.
- Disable submit: `[disabled]="!registerForm.valid"`.
- Show errors with `@if` (only when not pristine):

```html
@if (registerForm.controls['userName'].errors && !registerForm.controls['userName'].pristine) {
  <small>Invalid</small>
}
```
