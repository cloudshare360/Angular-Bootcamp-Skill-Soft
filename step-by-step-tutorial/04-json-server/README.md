# 04 — JSON Server (Day 01 Part 4)

```bash
npm install json-server --save-dev
```

Create `src/data/db.json`:
```json
{ "employees": [ { "username": "Axle", "password": "1234" } ] }
```

Add script in `package.json`:
```json
"server": "json-server --watch ./src/data/db.json"
```

Run `npm run server` → API at http://localhost:4201/employees.
