# Introduction to Angular 19 — Day 02 Tutorial (Step by Step)

Based on: `Day02 NG19 Intro.pdf` (24 pages)

## Overview
Extend the Day 01 app: add form validation, fix HTML/routing, make API calls with HttpClient, use Observables/async pipe, POST data, build a login form, optionally persist login and move auth to a service.

**Prereqs:** Day 01 app running, JSON server on port 4201 (`npm run server`), Angular app on 4200 (`ng serve`).

---

## Part 01 — Validation

1. In `register.component.ts`, import `Validators` (and `OnInit` if needed):
   ```ts
   import { Component, OnInit } from '@angular/core';
   import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
   ```
2. Add required validators as the second argument to each `FormControl`:
   ```ts
   export class RegisterComponent {
     registerForm = new FormGroup({
       userName: new FormControl('', [Validators.required]),
       password: new FormControl('', [Validators.required])
     });
   }
   ```
3. In `register.component.html`, disable submit until valid:
   ```html
   <button type="submit" class="btn btn-primary" [disabled]="!registerForm.valid">Submit</button>
   ```
4. Show an error message with the new `@if` control flow (username):
   ```html
   <input type="text" class="form-control" id="username" formControlName="userName">
   @if (registerForm.controls['userName'].errors) {
     <span>Invalid</span>
   }
   ```
5. Do the same for password.
6. Only show the message after the user has interacted (use `pristine`):
   ```html
   @if (
     registerForm.controls['userName'].errors &&
     !registerForm.controls['userName'].pristine
   ) {
     <span>Invalid</span>
   }
   ```
   Apply the same pattern to password.

**Checkpoint:** both fields show "Invalid" until a character is entered; submit is disabled when empty.

---

## Part 02 — Fixing the HTML and Complete Routing

1. In `home.component.html`, replace physical links with router links:
   ```html
   <nav>
     <ul>
       <li><a routerLink="/home">home</a></li>
       <li><a routerLink="/register">register</a></li>
       <li><a routerLink="/login">login</a></li>
     </ul>
   </nav>
   ```
   Apply the same change in `register.component.html` (login component is created in Part 06).
2. In `src/styles.css`, style the header link:
   ```css
   header h1 a {
     color: red;
     text-decoration: none;
   }
   ```
3. Comment out these legacy rules:
   ```css
   /* label{
     display:inline-block;
     width:150px;
     text-align:right;
   }
   button{
     margin-left:155px;
     margin-top:10px;
   }
   */
   ```
4. Add navigation styling:
   ```css
   nav {
     text-align: left;
     background-color: lightgray;
     border-bottom: 1px solid gray;
     height: 46px;
   }
   #logo {
     float: right;
     width: 160px;
     height: 94px;
   }
   nav li, nav a {
     display: inline-block;
     text-decoration: none;
   }
   ```
5. Import `RouterModule` in any component using `routerLink` (e.g. `home` and `register`):
   ```ts
   import { RouterModule } from '@angular/router';

   @Component({
     selector: 'app-home',
     imports: [RouterModule],
     templateUrl: './home.component.html',
     styleUrl: './home.component.css'
   })
   ```

**Checkpoint:** nav links navigate without full page reload.

---

## Part 03 — API Calls

1. Generate an employees component:
   ```bash
   ng g c employees
   ```
2. Add the route:
   ```ts
   import { EmployeesComponent } from './employees/employees.component';

   export const routes: Routes = [
     { path: '', redirectTo: '/home', pathMatch: 'full' },
     { path: 'home', component: HomeComponent },
     { path: 'register', component: RegisterComponent },
     { path: 'employees', component: EmployeesComponent }
   ];
   ```
3. Enable HttpClient in `app.config.ts`:
   ```ts
   import { provideHttpClient } from '@angular/common/http';

   export const appConfig: ApplicationConfig = {
     providers: [
       provideZoneChangeDetection({ eventCoalescing: true }),
       provideRouter(routes),
       provideHttpClient()
     ]
   };
   ```
4. In `employees.component.ts`, inject `HttpClient` and import helpers:
   ```ts
   import { Component, OnInit } from '@angular/core';
   import { HttpClient } from '@angular/common/http';
   import { Observable } from 'rxjs';
   ```
5. Declare the observable and fetch on init:
   ```ts
   export class EmployeesComponent implements OnInit {
     employees$!: Observable<any>;
     constructor(private http: HttpClient) {}

     ngOnInit() {
       this.employees$ = this.http.get('http://localhost:4201/employees');
       console.log(this.employees$);
     }
   }
   ```
6. (Optional) Type the response:
   ```ts
   employees$!: Observable<Employee[]>;
   this.employees$ = this.http.get<Employee[]>('http://localhost:4201/employees');
   ```
7. Add a nav link/path for `/employees`.

**Checkpoint:** `ngOnInit` logs an Observable; the employees route loads.

---

## Part 04 — Observables and Async

1. Import `CommonModule` and add it to `employees` component `imports`:
   ```ts
   import { CommonModule } from '@angular/common';

   @Component({
     selector: 'app-employees',
     imports: [CommonModule],
     templateUrl: './employees.component.html',
     styleUrl: './employees.component.css'
   })
   ```
2. Render the list with `@for` + `async` in the template:
   ```html
   @for (employee of employees$ | async; track $index) {
     <div>
       Employee {{ employee.username }} using {{ employee.password }}
     </div>
   }
   ```
3. (Optional) Use a typed `Employee` interface instead of `any`.

**Checkpoint:** employees are listed on the page.

---

## Part 05 — Post Request

1. In `register.component.ts`, inject `HttpClient` and import `RouterLink` if needed:
   ```ts
   import { HttpClient } from '@angular/common/http';
   import { RouterLink } from '@angular/router';
   ```
2. Add `HttpClient` to the constructor:
   ```ts
   constructor(private http: HttpClient) {}
   ```
3. POST the form value to the JSON server:
   ```ts
   onSubmit() {
     this.http.post(
       'http://localhost:4201/employees',
       this.registerForm.value
     ).subscribe(response => console.log(response));
   }
   ```
4. Handle errors with the Observable callbacks:
   ```ts
   onSubmit() {
     this.http.post<any>('http://localhost:4201/employees', this.registerForm.value)
       .subscribe({
         next: data => console.log(data),
         error: err => console.log(err)
       });
   }
   ```
   (The third callback is `complete`, e.g. `complete: () => console.log('done')`.)

**Checkpoint:** submitting adds a new employee (see a new `id`); refresh http://localhost:4201/employees to confirm.

---

## Part 06 — Logging In

1. Generate a login component (skip tests, no CSS):
   ```bash
   ng g c login --skip-tests -s
   ```
2. In `login.component.ts`, import `HttpClient`, forms helpers, and `RouterLink`; add `ReactiveFormsModule` and `RouterLink` to `imports`.
3. Copy the register form logic into `login`, rename `registerForm` → `loginForm`, clear `onSubmit()`, and remove any existing Observable.
4. Update the heading/button text to reflect a login form.
5. Add a `/login` route and nav link.

**Checkpoint:** `/login` renders a login form.

---

## Part 07 (Optional) — Persist Login

1. In `login.component.ts`, add an observable and form state:
   ```ts
   import { Observable } from 'rxjs';
   import { Router } from '@angular/router';

   export class LoginComponent implements OnInit {
     user$!: Observable<any>;
     currentUser = '';
     currentPassword = '';
     constructor(private http: HttpClient, private router: Router) {}

     ngOnInit() {}
   }
   ```
2. On submit, fetch the employee matching the username via query params:
   ```ts
   onSubmit(): void {
     let currentUser = this.loginForm.value.userName;
     let currentPassword = this.loginForm.value.password;
     this.user$ = this.http.get('http://localhost:4201/employees', {
       params: { userName: currentUser }
     });
     this.user$.subscribe(data => {
       if (data[0] &&
           currentUser === data[0].username &&
           currentPassword === data[0].password) {
         console.log('Valid User');
         localStorage.setItem('validuser', currentUser);
         this.router.navigateByUrl('/home');
       } else {
         console.log('Invalid User');
         this.router.navigateByUrl('/login');
       }
     });
   }
   ```

**Checkpoint:** valid credentials redirect to `/home` and store `validuser`; invalid ones stay/redirect to `/login`.

---

## Part 08 (Optional) — Moving to a Service

1. Generate an auth service (stop the app first if needed):
   ```bash
   ng generate service auth
   ```
2. In `auth.service.ts`, create an injectable with `HttpClient`:
   ```ts
   import { Injectable } from '@angular/core';
   import { HttpClient } from '@angular/common/http';
   import { Observable } from 'rxjs';
   import { Subject } from 'rxjs';

   @Injectable({ providedIn: 'root' })
   export class AuthService {
     user$: Observable<any>;
     constructor(private http: HttpClient) {}

     login(userData: any): Observable<boolean> {
       const { userName, password } = userData;
       let isLoggedIn = false;
       const subject = new Subject<boolean>();

       this.user$ = this.http.get('http://localhost:4201/employees', {
         params: { userName }
       });
       this.user$.subscribe(data => {
         if (data[0]) {
           if (userName === data[0].username && password === data[0].password) {
             localStorage.setItem('validuser', userName);
             isLoggedIn = true;
           } else {
             isLoggedIn = false;
           }
         } else {
           isLoggedIn = false;
         }
         subject.next(isLoggedIn);
       });
       return subject.asObservable();
     }
   }
   ```
   Note: if TS complains about `user$` having no initializer, add `!` (e.g. `user$!: Observable<any>`) or set `strictPropertyInitialization` appropriately in `tsconfig.json`.

3. In `login.component.ts`, remove inline login logic and inject `AuthService`:
   ```ts
   import { AuthService } from './auth.service';

   export class LoginComponent implements OnInit {
     frmLogin: FormGroup;
     loginStatus$: Observable<boolean>;

     constructor(private router: Router, private auth: AuthService) {
       this.frmLogin = this.createFormGroup();
     }

     createFormGroup() {
       return new FormGroup({
         userName: new FormControl('', [Validators.required]),
         password: new FormControl('', [Validators.required])
       });
     }

     onSubmit(): void {
       this.loginStatus$ = this.auth.login(this.frmLogin.value);
       this.loginStatus$.subscribe(status => {
         if (status) {
           this.router.navigateByUrl('/home');
         } else {
           this.router.navigateByUrl('/login');
         }
       });
     }
   }
   ```

**Checkpoint:** login works via the shared `AuthService`; the service is injectable and singleton.

---

## Appendix A — Form and Controls Status
- **pristine vs dirty:** untouched vs changed value.
- **untouched vs touched:** not interacted vs interacted.
- **valid vs invalid:** passes/fails validation rules.
- **pending:** async validator in progress.

## Appendix B — Asynchronous JavaScript (reference)
Observables/Subjects and async patterns relate to the Asynchronous JavaScript bootcamp.
