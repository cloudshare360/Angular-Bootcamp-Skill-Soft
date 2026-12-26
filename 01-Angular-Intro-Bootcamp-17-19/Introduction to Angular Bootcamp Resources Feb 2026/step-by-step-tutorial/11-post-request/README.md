# 11 — POST Request (Day 02 Part 5)

In `RegisterComponent`, inject `HttpClient` and:
```ts
onSubmit() {
  this.http.post<any>('http://localhost:4201/employees', this.registerForm.value)
    .subscribe({
      next: data => console.log(data),
      error: err => console.log(err)
    });
}
```
Confirm new employee appears at http://localhost:4201/employees.
