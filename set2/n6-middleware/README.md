# N6 - Middleware and API Testing

A Students REST API using Node.js' built-in `http` module, with in-memory sample data.

## Run
1. Open this folder in VS Code.
2. Replace the name and section placeholders at the top of `server.js`.
3. Run `npm start` in the terminal.
4. Keep the terminal running while testing at `http://localhost:8000`.

## Middleware
- `loggerMiddleware` logs the date/time, HTTP method, and URL for every request.
- `jsonMiddleware` sets `Content-Type: application/json; charset=UTF-8`.
- Both call `next()` to continue to the next middleware or route handler.

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Returns all students |
| GET | `/api/students/:id` | Returns one student by ID |
| POST | `/api/students` | Adds a student from a JSON body |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

All responses are JSON. Success statuses include 200 and 201; error statuses include 400, 404, and 405.

### POST example
```json
{"name":"Morgan Lee","course":"BSIT","year":1}
```

### PUT example
```json
{"name":"Jamie Cruz Updated","year":3}
```

Use Thunder Client or Postman to test all five methods. Data resets when the server restarts.
