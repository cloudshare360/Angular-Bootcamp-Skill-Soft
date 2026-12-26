# Step-by-Step Tutorial — Angular 19 (Day 01 + Day 02)

Hands-on walkthrough derived from the NG19 PDFs in
`01-Angular-Intro-Bootcamp-17-19/Introduction to Angular Bootcamp Resources Feb 2026/`.

## Structure

- `<topic>/` — one folder per Part, with a README (run, features, achieved, concepts/theory, hands-on) and a `code/` subfolder containing the runnable Angular app for that topic.
- `hands-on/` — the canonical runnable Angular 19 standalone project (`src/`) containing all code for the topics (used for tests).
- `TUTORIAL-Day01.md`, `TUTORIAL-Day02.md` — full step-by-step tutorials.

## Topic index

| Folder | Topic | Part |
|---|---|---|
| `01-setup` | Create/serve Angular 19 app | Day 01 P1 |
| `02-home-component` | Add home component + HTML/CSS | Day 01 P2 |
| `03-routing` | Routes + default redirect | Day 01 P3 |
| `04-json-server` | Mock API with db.json | Day 01 P4 |
| `05-bootstrap` | Add Bootstrap/ng-bootstrap | Day 01 P5 |
| `06-forms` | Reactive register form | Day 01 P6 |
| `07-validation` | Validators + @if errors | Day 02 P1 |
| `08-html-routing` | routerLink + nav styles | Day 02 P2 |
| `09-api-calls` | HttpClient + employees | Day 02 P3 |
| `10-observables` | Observable + async pipe | Day 02 P4 |
| `11-post-request` | POST + error handling | Day 02 P5 |
| `12-login` | Login component | Day 02 P6 |
| `13-persist-login` | localStorage + redirect | Day 02 P7 |
| `14-service` | AuthService refactor | Day 02 P8 |

## Run a topic app

```bash
cd <topic>/code
npm install --legacy-peer-deps
npm run server     # terminal 1 — json-server on :4201
npm start          # terminal 2 — Angular on :4200
```

Open http://localhost:4200

## Run the canonical hands-on app

```bash
cd hands-on
npm install --legacy-peer-deps
npm run server     # terminal 1 — json-server on :4201
npm start          # terminal 2 — Angular on :4200
```

## Tests (in hands-on/)

```bash
npm test           # 23 unit tests, 100% coverage
npx playwright test # 8 functional/integration tests
```

Note: JSON Server queries by field name; use `?username=<value>` for lookup.
