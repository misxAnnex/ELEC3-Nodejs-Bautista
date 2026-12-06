# N5 - REST-style API

A simple Students REST API built with Node.js' built-in `http` module.
The data is stored in an in-memory array, so no database is required.

## Setup and run

1. Open this `n5-api` folder in VS Code.
2. Make sure Node.js is installed.
3. Open the terminal in this folder.
4. Run:

   ```bash
   npm start
   ```

5. The API runs at `http://localhost:8000`.
6. Keep the terminal open while testing. Data changes reset when the server restarts.

## Resource

`students`

Each student has:
- `id` — number assigned by the server
- `name` — student's name
- `course` — course/program
- `year` — year level

## Endpoints

| Method | Endpoint | What it does | Success status |
|---|---|---|---|
| GET | `/api/students` | Returns all students | 200 OK |
| GET | `/api/students/:id` | Returns one student by ID | 200 OK |
| POST | `/api/students` | Adds a student from a JSON request body | 201 Created |
| PUT | `/api/students/:id` | Updates an existing student | 200 OK |
| DELETE | `/api/students/:id` | Deletes a student | 200 OK |

All responses use JSON. If an endpoint or student ID is not found, the API returns a JSON error message with status `404`. Invalid input returns `400`, and an unsupported method returns `405`.

## Example request bodies

### POST `/api/students`

```json
{
  "name": "Morgan Lee",
  "course": "BSIT",
  "year": 1
}
```

### PUT `/api/students/2`

```json
{
  "name": "Jamie Cruz Updated",
  "year": 3
}
```

## Testing

You can test the endpoints with Postman, Thunder Client in VS Code, or `curl`.

Examples using curl:

```bash
curl http://localhost:8000/api/students
curl http://localhost:8000/api/students/1
curl -X POST http://localhost:8000/api/students -H "Content-Type: application/json" -d "{\"name\":\"Morgan Lee\",\"course\":\"BSIT\",\"year\":1}"
curl -X PUT http://localhost:8000/api/students/2 -H "Content-Type: application/json" -d "{\"year\":3}"
curl -X DELETE http://localhost:8000/api/students/3
```
