# 30-Day Employee Weight Loss Competition

## 1. Overview & Goals

### 1.1 Purpose

This document defines the version 1 technical specification for a web application that runs a single 30-day employee weight loss competition. The application allows employees to register, manage a basic profile, and submit one weight entry per day. It also allows an administrator to manage employees, correct weight entries, and calculate the winner at the end of the competition.

The v1 system is intentionally narrow in scope. It is designed to support one company-wide competition period, not a reusable multi-event competition platform.

### 1.2 Primary Goals

- Provide a simple employee self-service experience for registration and daily weight logging.
- Provide each employee with access to only their own weight history and dates entered.
- Use a straightforward architecture that is easy to implement and maintain for v1.

### 1.3 v1 Scope

Included in v1:

- Employee self-registration.

### 1.4 Technical Stack

Frontend:

- Angular 21.
- Angular Signals for application state.
- Modern Angular template control flow using `@if` and `@for`.
- Regular CSS for styling.

Backend:

- Node.js.
- Express.
- TypeScript.

Database:

- MongoDB.
- Mongoose.

### 1.5 Theme Direction

The UI theme should be based on the provided `wlcompete.png` reference.

Key visual characteristics to preserve:

- A clear, simple top navigation bar.
- A content-first page layout with left-weighted main content
- Attempt to build four separate visual areas, the top including navigation, the right side including the aside bar and the footer. 
- Regular CSS with a clean desktop-first layout that also adapts to mobile screens.

Recommended design translation for implementation:

- Use a black top header with a contrasting accent area.
- Use white or light gray content panels with visible section boundaries.
- Keep the application visually simple rather than highly decorative.
- Reuse a common shell across employee and admin screens.

## 2. System Scope and Constraints

### 2.1 Competition Model

There is no exact strategy for the competition.
Participants will register and begin entering weights


### 2.2 Privacy Model

Identity is established via a simple login form but is not enforced server-side per request. Privacy is maintained at the display layer only.

Participants can view:

- Their own profile data after logging in.
- Their own weight entries and logged dates on their personal history page.

The leaderboard displays only anonymized aggregate data (display name, total weight lost, percent weight lost) and never exposes raw weights or entry dates of other participants.


### 2.3 Simple Login Identity Model

v1 uses a simple login form where participants enter their email and password. The backend performs a case-insensitive email lookup and a raw text password comparison against the stored value. On a successful match, the participant's profile data is returned to the frontend.

The frontend stores the logged-in participant's data in `localStorage` and hydrates it into a service-level signal on app bootstrap. This login state is used to identify the participant in subsequent API requests by including their `employeeId` in the request body or URL path.

The server performs no per-request identity verification. There are no sessions, tokens, cookies, or route guards. The login is a UX-level gate, not a security enforcement mechanism.

This model is intentional for v1 and should be clearly documented as unsuitable for production use.

## 3. Information Architecture

### 3.1 Angular Application Structure

The frontend should be implemented as a standalone Angular application using route-based feature separation.

- **Reactivity:** Use Angular Signals for all component state.
- **Change Detection:** Enable `provideExperimentalZonelessChangeDetection()` in `app.config.ts` to leverage the modern Angular 21 zoneless model.
- **Routing:** Enable `withComponentInputBinding()` in the router configuration. This allows route parameters (like employee IDs for the Admin view) to be received as `input()` signals.
- **State Management:** Use `computed()` signals for derived data, such as filtering or sorting weight history.

Suggested high-level structure:

- `core`: HTTP interceptors, app shell, shared layout state.
- `shared`: reusable UI components, form helpers, validation messaging, common CSS utilities.
- `features/participants`: participant registration.
- `features/auth`: login form and login state management.


### 3.2 Route Map

Required Angular routes:

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Landing page with competition overview and registration entry point |
| `/register` | Public | Participant self-registration page |
| `/login` | Public | Participant login page |
| `/app` | Public | App shell and redirect route |

### 3.3 Required Angular Components

Core layout components:

- `AppShellComponent`
- `TopNavComponent`
- `PageHeaderComponent`
- `SidebarPanelComponent`
- `FooterPanelComponent`


Auth components:

- `LoginFormComponent`

Employee components:

- `ProfileFormComponent`
- `DailyLogPageComponent`
- `WeightEntryFormComponent`


### 3.4 Frontend State Design with Signals

Global or feature-level Signals stores/services should manage:

- Logged-in participant state.
- Competition window metadata.
- Daily log submission state.
- Personal weight history.

Suggested Signals stores/services:

- `AuthStore`
- `ProfileStore`
- `WeightsStore`

State rules:

- Logged-in participant state is persisted to `localStorage` and hydrated into the `AuthStore` signal on app bootstrap.
- If `localStorage` contains a valid participant record on bootstrap, the user is treated as logged in without re-authenticating.

## 4. Data Models

### 4.1 Persistence Approach

The data model for v1 uses two primary collections:

- `participants`
- `weights`

This keeps the domain simple and aligns with the required scope. Aggregate values such as total loss, first entry, latest entry, leaderboard position, and winner result should be computed at read time rather than stored permanently.

Persistence naming note:

- The MongoDB collection that stores employee account records is named `participants`.


### 4.2 Participant Schema

Collection: `participants`

Purpose:

- Stores employee identity and basic profile information.

Suggested schema shape:

```ts
{
  _id: ObjectId,
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  displayName: string,
  employeeId: string | null,
  department: string | null,
  updatedAt: Date,
}
```

Field definitions:

- `email`: required, unique, normalized to lowercase.
- `password`: required, stored as raw text. This is a v1 simplification unsuitable for production.
- `firstName`: required.
- `lastName`: required.
- `displayName`: required, can be derived at registration and edited later.
- `employeeId`: optional internal company identifier.
- `department`: optional profile field.
- `updatedAt`: required timestamp.

Indexes:

- Unique index on `email`.

Validation notes:

- Registration should reject duplicate emails.
- `displayName` should be trimmed and length limited.
- `email` should be case-insensitive in lookup and uniqueness handling.

### 4.3 Weight Schema

Collection: `weights`

Purpose:

- Stores one weight entry per employee per calendar day.
- Serves as the source of truth for personal history, leaderboard calculations, and winner calculation.

Suggested schema shape:

```ts
{
  _id: ObjectId,
  employeeId: ObjectId,
  weightValue: number,
  entryDate: Date,
  source: 'employee' | 'admin',
  updatedAt: Date
}
```

Field definitions:

- `employeeId`: required reference to employee.
- `weightValue`: required numeric value.
- `weightUnit`: fixed to `lb` in v1. This is an application constant and is not stored per record.
- `entryDate`: required date-only string in `YYYY-MM-DD` format representing the employee's submission day.
- `source`: indicates whether the entry originated from employee self-service or admin correction workflow.
- `updatedAt`: required timestamp.

Indexes:

- Compound unique index on `employeeId` plus `entryDate`.

Validation notes:

- `weightValue` must be positive.
- Recommended acceptable range for v1 is `50` to `300` pounds.
- `entryDate` must fall within the allowed competition range for employee self-entry.

## 5. API Endpoints

### 5.1 API Conventions

Base path:

- `/api`

Response conventions:

- JSON only.
- Consistent envelope is recommended for maintainability.

Suggested success envelope:

```json
{
  "data": {}
}
```

Suggested error envelope:

```json
{
  "error": {
    "code": "STRING_CODE",
    "message": "Human readable message"
  }
}
```

### 5.2 Participant Endpoints

#### `POST /api/participants`

Purpose:

- Register a new participant account.

Request body:

```json
{
  "email": "user@company.com",
  "password": "mysecretpassword",
  "firstName": "Jamie",
  "lastName": "Taylor",
  "displayName": "Jamie Taylor",
  "employeeId": "E12345",
  "department": "Operations"
}
```

Behavior:

- Creates a new participant record.
- Normalizes email.
- Rejects duplicate email.

Primary errors:

- `400` invalid payload.
- `409` email already exists.

#### `POST /api/login`

Purpose:

- Authenticate a participant using email and password.

Request body:

```json
{
  "email": "user@company.com",
  "password": "mysecretpassword"
}
```

Behavior:

- Performs case-insensitive email lookup.
- Compares submitted password against stored raw text password.
- Returns the participant's profile data on success.

Response fields:

- `id`
- `email`
- `firstName`
- `lastName`
- `displayName`
- `employeeId`
- `department`

Primary errors:

- `400` invalid payload.
- `401` email not found or password does not match.

### 5.3 Profile Endpoints

#### `GET /api/profile/:employeeId`

Purpose:

- Fetch a participant's profile by ID.

Response fields:

- `id`
- `email`
- `firstName`
- `lastName`
- `displayName`
- `employeeId`
- `department`
- `updatedAt`

#### `PATCH /api/profile/:employeeId`

Purpose:

- Update a participant's editable profile fields.

Editable fields:

- `firstName`
- `lastName`
- `displayName`
- `employeeId`
- `department`

Non-editable:

- `email`

Primary errors:

- `400` invalid payload.
- `404` participant not found.

### 5.4 Weight Endpoints

#### `POST /api/weights`

Purpose:

- Submit a weight entry for a participant.

Request body:

```json
{
  "employeeId": "...",
  "weightValue": 212.4,
  "entryDate": "2026-04-08"
}
```

Behavior:

- Validates competition window.
- Validates one-entry-per-day rule.
- Creates a record with `source = employee`.
- Stores `weightUnit = lb`.

Primary errors:

- `400` invalid payload.
- `400` invalid or out-of-range date.
- `404` employee not found.
- `409` entry already exists for that employee and date.

#### `GET /api/weights/:employeeId`

Purpose:

- Return a participant's personal weight history.

Response:

- List of that participant's entries only.
- Sorted descending by `entryDate` by default.

#### `GET /api/weights/:employeeId/today`

Purpose:

- Check whether a participant has already submitted a weight for the current day.

Response:

- `hasEntryToday`
- today's entry if it exists

#### `GET /api/leaderboard`

Purpose:

- Return a privacy-safe company leaderboard.

Employee-visible response fields per row:

- `rank`
- `displayName`
- `totalWeightLost`
- `percentWeightLost`

Must not include:

- raw starting weight
- raw latest weight
- other employee weight-entry dates
- full entry history

Response behavior:

- Includes only participants with at least one entry in the competition window.
- Recommended to include employees with insufficient data as non-qualified rows only if the product owner wants visibility. Simpler v1 option is to include only qualified rows.

## 6. Business Rules

### 6.1 Registration Rules

- Employees may self-register in v1.
- All registrations create a participant account with a password.

### 6.2 Daily Log Rules

- Each employee may submit at most one weight entry per calendar day.
- Calendar day is based on the server-defined application timezone.
- Employees cannot edit or delete their own saved weight entries in v1.

### 6.3 Date Handling Rules

- The application should use one canonical timezone for both frontend display and backend enforcement.
- `entryDate` is the date-only business key.
- `updatedAt` is the technical timestamp.
- The duplicate-entry rule is enforced against `entryDate`, not `updatedAt`.

## 7. Frontend Specification

### 7.1 Shell and Layout

The Angular app uses a shared shell for all pages:

- Fixed top navigation.
- Main content area for page-specific work.
- Right-side supporting panel on desktop, collapsing below content on mobile.
- Footer to show copyright and current year

Suggested navigation items:

- Home
- Login
- Enter Weight
- My Weight

### 7.2 Feature Behavior

Landing page:

- Introduces the competition.
- Explains basic rules.
- Provides a registration link.

Registration page:

- Basic employee identity fields (name, email, department).
- Includes a password field.
- Rejects duplicate email.

Login page:

- Email and password fields.
- On successful login, stores participant data in `localStorage` and redirects to the app shell.
- On failure, displays an error message.

Daily log page:

- Weight input.
- Date defaults to current local date but must be validated against server rules.
- Disable form and message if today's entry already exists.

History page:

- Shows the selected participant's entries.
- Date-sorted table.


### 7.3 CSS Approach

- Use regular CSS, not utility-first frameworks.
- Organize styles by feature and shared layout.
- Define a small set of CSS variables for colors, spacing, borders, and typography.
- Preserve a straightforward enterprise-style look informed by the provided reference image.

## 8. Backend Specification

### 8.1 Service Layers

Recommended backend layering:

- `routes`: request wiring and middleware.
- `controllers`: request and response orchestration.
- `services`: business logic.
- `models`: Mongoose schemas.
- `middleware`: error handling.
- `config`: environment and competition settings.

### 8.2 Core Backend Services

Recommended service modules:

- `participants.service.ts`
- `profile.service.ts`
- `weights.service.ts`

Responsibilities:

- `participants.service.ts`: participant registration and login authentication.
- `profile.service.ts`: read and update a participant's profile by ID.
- `weights.service.ts`: create weight entries, fetch participant history, enforce daily uniqueness.

### 8.3 Middleware Requirements

Required middleware:

- JSON body parsing
- centralized error handler
- request logging middleware, optional but recommended

### 8.4 Configuration

Required environment configuration:

- `PORT`
- `MONGODB_URI`
- `APP_TIMEZONE`
- `COMPETITION_START_DATE`
- `COMPETITION_END_DATE`

## 9. Milestone-Based Implementation Plan

### Milestone 0: Foundation

Objectives:

- Establish the application spine before feature work begins.
- Split the foundation work into two ordered tracks: backend-first infrastructure and frontend shell wiring.
- Initialize Angular 21 frontend and Node.js plus Express plus TypeScript backend.
- Establish MongoDB and Mongoose connection.
- Set up project structure and environment configuration.
- Create base application shell aligned to the reference theme.

Deliverables:

- Express app scaffold with TypeScript config, environment loader, and error handling.
- Mongoose connection module.
- Initial Participant and Weight models.
- Minimal backend endpoints that allow frontend environment validation.
- Angular app scaffold with app shell, route configuration, shared CSS variables, common layout, and placeholder feature routes.

### Milestone 1: Participant Registration and Login

Objectives:

- Implement participant self-registration.
- Implement participant login.

Deliverables:

- Participant creation API route.
- Login API route.
- Registration screen.
- Login screen.


### Milestone 2: Profile

Objectives:

- Implement employee profile retrieval and editing.
- Surface current user identity in the app shell.

Deliverables:

- Profile API endpoints.
- Profile store.
- Profile page and form.

### Milestone 3: Weights

Objectives:

- Implement one-entry-per-day daily log.
- Implement personal history retrieval.
- Enforce competition-window and duplicate-date constraints.

Deliverables:

- Weight creation endpoint.
- Personal history endpoint.
- Daily log page.
- History page.
- Server-side duplicate protection.


## 10. Operational Policies

### 10.1 Timezone Policy

- The backend is the source of truth for competition-date validation.
- The frontend should display dates in the configured application timezone.
- The backend should reject entries outside the competition window even if the client submits them.

### 10.2 Data Integrity Policy

- Database constraints must enforce one participant weight entry per date.
- Business logic must also validate the same rule before insert.

### 10.3 v1 Production Warning

This specification uses a simple login model where passwords are stored as raw text and the server performs no per-request identity verification. Any logged-in user's `employeeId` is trusted without server-side session validation. This is a deliberate v1 simplification and must be replaced with proper authentication, password hashing, and server-side session management before any production use.

### 10.4 UI State Policy (Loading & Errors)
- **Omission Fix:** Every data-fetching Signal must have an associated `loading` and `error` state.
- **Implementation:** Use a `LinkedSignal` or a composite state object `state = signal({ data: [], loading: false, error: null })` to manage the lifecycle of asynchronous MongoDB requests.

## 11. Summary

This v1 application is a deliberately simple, company-wide weight loss competition platform built with Angular 21, Signals, Express, TypeScript, MongoDB, and Mongoose. It supports participant self-registration, simple email and password login, one daily weight entry, personal history, and a privacy-safe leaderboard. The architecture is intentionally narrow so the delivery team can move from foundation to a working release in a predictable sequence without carrying unnecessary platform complexity.