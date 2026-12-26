# 04 — JSON Server

## How to run
```bash
npm install json-server --save-dev
npm run server   # http://localhost:4201/employees
```

## Features covered
- Mock REST API with `db.json`
- `package.json` script `server`
- CRUD endpoint `/employees`

## What is achieved
A local mock backend serving employee data, used by the Angular app for API calls.

## Concepts & Theory
`json-server` turns a JSON file into a REST API. It watches `db.json` and exposes `/employees` CRUD endpoints.

## Hands-on
- `code/src/data/db.json`
- `code/package.json` ("server" script)
- Run: `cd code && npm install --legacy-peer-deps && npm run server`

