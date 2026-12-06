// Name: Jay-Anne Delos Reyes Bautista
// Section: IV-BSIT-A
// Activity: N6 - Middleware and API Testing
// Date: December 6, 2026

const http = require("http");
const PORT = 8000;
const RESOURCE = "students";

let students = [
  { id: 1, name: "Alex Reyes", course: "BSIT", year: 1 },
  { id: 2, name: "Jamie Cruz", course: "BSIT", year: 2 },
  { id: 3, name: "Taylor Santos", course: "BSIT", year: 3 }
];
let nextId = 4;

// Middleware 1: log the date/time, HTTP method, and URL.
function loggerMiddleware(request, response, next) {
  console.log(`[${new Date().toLocaleString()}] ${request.method} ${request.url}`);
  next();
}

// Middleware 2: set the JSON response header for every API response.
function jsonMiddleware(request, response, next) {
  response.setHeader("Content-Type", "application/json; charset=UTF-8");
  next();
}

function sendJson(response, statusCode, data) {
  response.statusCode = statusCode;
  response.end(JSON.stringify(data, null, 2));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", chunk => {
      body += chunk;
      if (body.length > 1000000) reject(new Error("Request body is too large."));
    });
    request.on("end", () => {
      if (!body.trim()) return resolve({});
      try { resolve(JSON.parse(body)); }
      catch { reject(new Error("Invalid JSON in request body.")); }
    });
    request.on("error", reject);
  });
}

async function routeHandler(request, response) {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);

  if (parts[0] !== "api" || parts[1] !== RESOURCE || parts.length > 3) {
    return sendJson(response, 404, { message: "Endpoint not found." });
  }

  const hasId = parts.length === 3;
  const id = hasId ? Number(parts[2]) : null;
  if (hasId && (!Number.isInteger(id) || id <= 0)) {
    return sendJson(response, 400, { message: "A valid numeric ID is required." });
  }

  if (request.method === "GET" && !hasId)
    return sendJson(response, 200, students);

  if (request.method === "GET" && hasId) {
    const student = students.find(item => item.id === id);
    return student
      ? sendJson(response, 200, student)
      : sendJson(response, 404, { message: "Student not found." });
  }

  if (request.method === "POST" && !hasId) {
    try {
      const data = await readJsonBody(request);
      if (typeof data.name !== "string" || !data.name.trim() ||
          typeof data.course !== "string" || !data.course.trim() ||
          !Number.isInteger(data.year) || data.year < 1) {
        return sendJson(response, 400, {
          message: "Please provide name, course, and a positive whole-number year."
        });
      }
      const student = {
        id: nextId++, name: data.name.trim(),
        course: data.course.trim(), year: data.year
      };
      students.push(student);
      return sendJson(response, 201, student);
    } catch (error) {
      return sendJson(response, 400, { message: error.message });
    }
  }

  if (request.method === "PUT" && hasId) {
    const student = students.find(item => item.id === id);
    if (!student) return sendJson(response, 404, { message: "Student not found." });
    try {
      const data = await readJsonBody(request);
      if (data.name !== undefined &&
          (typeof data.name !== "string" || !data.name.trim()))
        return sendJson(response, 400, { message: "Name must be a non-empty string." });
      if (data.course !== undefined &&
          (typeof data.course !== "string" || !data.course.trim()))
        return sendJson(response, 400, { message: "Course must be a non-empty string." });
      if (data.year !== undefined && (!Number.isInteger(data.year) || data.year < 1))
        return sendJson(response, 400, { message: "Year must be a positive whole number." });

      if (data.name !== undefined) student.name = data.name.trim();
      if (data.course !== undefined) student.course = data.course.trim();
      if (data.year !== undefined) student.year = data.year;
      return sendJson(response, 200, student);
    } catch (error) {
      return sendJson(response, 400, { message: error.message });
    }
  }

  if (request.method === "DELETE" && hasId) {
    const index = students.findIndex(item => item.id === id);
    if (index === -1) return sendJson(response, 404, { message: "Student not found." });
    const deleted = students.splice(index, 1)[0];
    return sendJson(response, 200, {
      message: "Student deleted successfully.", student: deleted
    });
  }

  return sendJson(response, 405, { message: "Method not allowed for this endpoint." });
}

// Middleware pipeline: each middleware calls next() to continue.
function runMiddleware(request, response, handler) {
  const middlewares = [loggerMiddleware, jsonMiddleware];
  let index = 0;
  function next() {
    if (index < middlewares.length) {
      const middleware = middlewares[index++];
      middleware(request, response, next);
    } else {
      handler(request, response);
    }
  }
  next();
}

const server = http.createServer((request, response) => {
  runMiddleware(request, response, routeHandler);
});

server.listen(PORT, () => {
  console.log(`Students REST API with middleware is running at http://localhost:${PORT}`);
  console.log(`Available endpoint: /api/${RESOURCE}`);
  console.log("Press Ctrl + C to stop the server.");
});
