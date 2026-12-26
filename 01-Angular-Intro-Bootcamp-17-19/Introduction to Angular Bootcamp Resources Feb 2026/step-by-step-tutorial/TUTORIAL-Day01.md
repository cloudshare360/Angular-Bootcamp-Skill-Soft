# Introduction to Angular 19 — Day 01 Tutorial (Step by Step)

Based on: `Day01 NG19 Intro.pdf` (21 pages)

## Overview
Build a standalone Angular 19 app (`skills19`), add a home component, configure routing, run a JSON server, add Bootstrap, and build a reactive register form.

**Prereqs:** Node.js, npm, VS Code, Angular CLI 19.

```bash
npm install -g @angular/cli@19.0.0
ng --version
```

---

## Part 01 — NG19 Setup

1. From your root folder, create the app (skip tests and git):
   ```bash
   ng new skills19 --skip-tests --skip-git
   ```
   - Choose CSS when prompted (or add `--style-css` to skip the prompt).
   - Answer **N** to SSR questions.
   - For a non-standalone app add `--no-standalone` (this tutorial uses standalone).
2. Open `skills19` in VS Code, then:
   ```bash
   ng serve -o
   ```
   App runs at http://localhost:4200/.
3. Open `src/app/app.component.html`. Keep only the `<h1>Hello, {{ title }}</h1>` and `<router-outlet />` lines (around line 228 in the default boilerplate).
4. Make `title` a signal in `app.component.ts` and read it with `()` in the template:
   ```ts
   import { Component, signal } from '@angular/core';

   @Component({
     selector: 'app-root',
     standalone: true,
     templateUrl: './app.component.html',
     styleUrls: ['./app.component.css']
   })
   export class AppComponent {
     title = signal('skills19');
   }
   ```
   ```html
   <h1>Hello, {{ title() }}</h1>
   <p>Congratulations! Your app is running.</p>
   <router-outlet />
   ```
5. Note: each part is followed by a zipped file. Most zip `app/` folders assume you have a base app; Part 01 provides the full app (see its README).

**Checkpoint:** browser shows "Hello, skills19" and the router outlet.

---

## Part 02 — Configuring New App

1. Open `app.component.ts`. The selector is `app-root`; `index.html` contains `<app-root>` in `<body>`.
2. Generate a home component:
   ```bash
   ng g c home
   ```
   Add `-s` to skip the CSS file (`ng g c home -s`).
3. Import `HomeComponent` in `app.component.ts` and add it to `imports`:
   ```ts
   import { HomeComponent } from './home/home.component';

   @Component({
     selector: 'app-root',
     standalone: true,
     imports: [RouterOutlet, HomeComponent],
     templateUrl: './app.component.html',
     styleUrls: ['./app.component.css']
   })
   ```
4. In `home.component.html`, put `<app-home></app-home>` in `app.component.html` (keep `<router-outlet />` last).
5. Copy the body content from the original `index.html` (folder `HTML/`) into `home.component.html`, excluding the `<body>` tags and any `<script>` tags.
6. Copy `chart.gif` from `HTML/` into the app `public/` folder (or into `public/assets/`). Reference it as `src="chart.gif"` (or `assets/chart.gif`).
   - If you get an optimization error, import `NgOptimizedImage` from `@angular/common` and add it to the component `imports`.
7. Copy the original CSS from `HTML/styles.css` into `src/styles.css` (replacing the default), and remove the extra style line from `app.component.html` if needed.

**Checkpoint:** home page shows the copied HTML, logo, and styles.

---

## Part 03 — Routing

1. Open `src/app/app.routes.ts` (provided by default in Angular 19).
2. Register the home route:
   ```ts
   import { Routes } from '@angular/router';
   import { HomeComponent } from './home/home.component';

   export const routes: Routes = [
     { path: '', redirectTo: '/home', pathMatch: 'full' },
     { path: 'home', component: HomeComponent }
   ];
   ```
3. Remove `<app-home>` from `app.component.html`; keep only `<router-outlet />`.
4. Visit http://localhost:4200/ and http://localhost:4200/home to confirm.

---

## Part 04 — JSON Server

1. Install JSON Server (run from the `skills19` folder):
   ```bash
   npm install json-server --save-dev
   ```
2. Create `src/data/db.json`:
   ```json
   {
     "employees": [
       { "username": "Axle", "password": "1234" }
     ]
   }
   ```
3. Add a `server` script to `package.json` `scripts`:
   ```json
   "server": "json-server --watch ./src/data/db.json"
   ```
   (json-server 1.0.0+ does not need `--watch`.)
4. Start it in a separate terminal:
   ```bash
   npm run server
   ```
5. Open http://localhost:4201/employees (or the Resources route shown in the terminal) to verify data.

**Checkpoint:** JSON server returns your employees list.

---

## Part 05 — Add Bootstrap

1. In the app folder:
   ```bash
   ng add @ng-bootstrap/ng-bootstrap
   ```
   or:
   ```bash
   npm install bootstrap@latest
   ```
   Answer **Y** to any prompts.
2. Confirm `angular.json` includes the bootstrap CSS in `styles`:
   ```json
   "styles": [
     "node_modules/bootstrap/dist/css/bootstrap.min.css",
     "src/styles.css"
   ]
   ```
   If missing, add it manually.

**Checkpoint:** Bootstrap styling applies.

---

## Part 06 — NG19 Forms (Reactive Register)

1. Generate a register component:
   ```bash
   ng g c register
   ```
2. Copy `home.component.html` into `register.component.html`; inside `<main>` replace content with a form:
   ```html
   <div class="container">
     <h2 class="pb-2">Register Form</h2>
     <form>
       <div class="form-group">
         <label for="username">User name</label>
         <input type="text" class="form-control" id="username">
       </div>
       <div class="form-group">
         <label for="password">Password</label>
         <input type="password" class="form-control" id="password">
       </div>
       <button type="submit" class="btn btn-primary">Submit</button>
     </form>
   </div>
   ```
3. Add a route (see Part 03 pattern):
   ```ts
   import { RegisterComponent } from './register/register.component';

   export const routes: Routes = [
     { path: '', redirectTo: 'home', pathMatch: 'full' },
     { path: 'home', component: HomeComponent },
     { path: 'register', component: RegisterComponent }
   ];
   ```
4. Wrap the form in a `div.container` with an `<h2 class="pb-2">Register Form</h2>`. Field names must match the DB.
5. In `register.component.ts`, import forms helpers and `ReactiveFormsModule`:
   ```ts
   import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
   ```
6. Add `ReactiveFormsModule` to the component `imports`.
7. Create the form group:
   ```ts
   export class RegisterComponent {
     registerForm = new FormGroup({
       userName: new FormControl(),
       password: new FormControl()
     });
   }
   ```
8. Add a submit handler:
   ```ts
   onSubmit() {}
   ```
9. Bind the form in the template:
   ```html
   <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
   ```
10. Bind each control:
    ```html
    <input type="text" class="form-control" id="username" formControlName="userName">
    <input type="password" class="form-control" id="password" formControlName="password">
    ```
11. Log values on submit:
    ```ts
    onSubmit() {
      console.warn(
        `You entered: userName: ${this.registerForm.controls['userName'].value}, ` +
        `And password: ${this.registerForm.controls['password'].value}`
      );
    }
    ```
    (For the whole form: `console.log(this.registerForm.value)`.)

**Checkpoint:** http://localhost:4200/register renders the form; submitting logs values.

---

## Appendix A — Install Angular 19 on Ubuntu 22

```bash
sudo apt update
sudo apt install nodejs
sudo apt install npm
npm install -g @angular/cli
nodejs -v
npm -v
ng --version
```
Install the Angular Language Service in VS Code if prompted.

## Appendix B — Angular Architectural Concepts
- **Modules (NgModules):** TypeScript classes with `@NgModule` (declarations, exports, imports, providers, bootstrap). Standalone components reduce the need for NgModules.
- **Components:** TypeScript class + HTML template + stylesheet, declared with `@Component` (selector, templateUrl, styleUrls).
- **Directives:** Component (`@Component`), Structural (`*ngIf`, `*ngFor`), Attribute (`ngClass`, `ngStyle`).
- **Building blocks:** Modules, Components, Templates, Services, Metadata, Directives, Data binding, Dependency injection.
- **CLI commands:** `ng new`, `ng serve`, `ng build`, `ng test`, `ng add`, `ng update`, `ng generate`.

## Appendix C — Angular Directives
- **Attribute directives** change DOM behavior/appearance (e.g. `[ngStyle]`).
- **Structural directives** add/remove DOM (start with `*`, e.g. `*ngIf`).
- Components are a special type of directive.

## Appendix D — Installation Issues
If `json-server` install fails, run `npm audit` to diagnose and fix.
