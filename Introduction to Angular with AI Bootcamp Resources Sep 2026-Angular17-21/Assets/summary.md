
**30-Day Employee Weight Loss Competition — Spec Summary**

A single-use internal web app for one company-wide 30-day weight loss competition.

**Stack:** Angular 21 (Signals, zoneless) + Node.js/Express/TypeScript + MongoDB/Mongoose. Regular CSS.

**Identity:** Simple email + raw text password login. No sessions, tokens, or server-side route protection. Login state persisted in `localStorage` and hydrated into an `AuthStore` signal. Explicitly marked as production-unsuitable.

**Data:** Two collections — `participants` (email, password, name, displayName, employeeId, department) and `weights` (employeeId FK, weightValue, entryDate, source). Weight unit fixed to `lb` as an app constant.

**API (7 endpoints):**
- `POST /api/participants` — register
- `POST /api/login` — authenticate
- `GET/PATCH /api/profile/:employeeId` — read/update profile
- `POST /api/weights` — submit daily entry
- `GET /api/weights/:employeeId` — personal history
- `GET /api/weights/:employeeId/today` — today's entry check
- `GET /api/leaderboard` — privacy-safe rankings (displayName, totalWeightLost, percentWeightLost only)

**Key rules:** One weight entry per calendar day per employee, enforced by compound unique index and business logic. Server is timezone authority. Employees cannot edit/delete their own entries. Competition window enforced server-side.

**Privacy:** Leaderboard shows only display name and aggregate loss data. No raw weights, dates, or history of other participants exposed.

**Frontend:** 4 routes (`/`, `/register`, `/login`, `/app`). Shared shell with top nav, sidebar, footer. Nav items: Home, Login, Enter Weight, My Weight.

**4 milestones:** Foundation → Registration + Login → Profile → Weights.
