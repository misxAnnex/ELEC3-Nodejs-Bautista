// Name: Jay-Anne Delos Reyes Bautista
// Section: IV-BSIT-A
// Activity: N5 - REST-style API
// Date: December 6, 2026

const http = require("http");

const PORT = 8000;
const RESOURCE = "students";

// In-memory sample data (no database required).
let students = [
    { id: 1, name: "Alex Reyes", course: "BSIT", year: 1 },
    { id: 2, name: "Jamie Cruz", course: "BSIT", year: 2 },
    { id: 3, name: "Taylor Santos", course: "BSIT", year: 3 }
];

let nextId = 4;

// Send every API response as JSON.
function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {
        "Content-Type": "application/json; charset=UTF-8"
    });
    response.end(JSON.stringify(data, null, 2));
}

// Read and parse a JSON request body.
function readJsonBody(request) {
    return new Promise((resolve, reject) => {
        let body = "";

        request.on("data", chunk => {
            body += chunk;

            // Prevent an unexpectedly large request body.
            if (body.length > 1_000_000) {
                reject(new Error("Request body is too large."));
                request.destroy();
            }
        });

        request.on("end", () => {
            if (!body.trim()) {
                resolve({});
                return;
            }

            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error("Invalid JSON in request body."));
            }
        });

        request.on("error", reject);
    });
}

const server = http.createServer(async (request, response) => {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    const segments = url.pathname.split("/").filter(Boolean);

    // Only handle /api/students and /api/students/:id.
    if (segments[0] !== "api" || segments[1] !== RESOURCE || segments.length > 3) {
        sendJson(response, 404, { message: "Endpoint not found." });
        return;
    }

    const hasId = segments.length === 3;
    const id = hasId ? Number(segments[2]) : null;

    if (hasId && (!Number.isInteger(id) || id <= 0)) {
        sendJson(response, 400, { message: "A valid numeric ID is required." });
        return;
    }

    // GET /api/students — return all students.
    if (request.method === "GET" && !hasId) {
        sendJson(response, 200, students);
        return;
    }

    // GET /api/students/:id — return one student.
    if (request.method === "GET" && hasId) {
        const student = students.find(item => item.id === id);

        if (!student) {
            sendJson(response, 404, { message: "Student not found." });
            return;
        }

        sendJson(response, 200, student);
        return;
    }

    // POST /api/students — add a student.
    if (request.method === "POST" && !hasId) {
        try {
            const data = await readJsonBody(request);

            if (typeof data.name !== "string" || !data.name.trim() ||
                typeof data.course !== "string" || !data.course.trim() ||
                !Number.isInteger(data.year) || data.year < 1) {
                sendJson(response, 400, {
                    message: "Please provide name, course, and a positive whole-number year."
                });
                return;
            }

            const newStudent = {
                id: nextId++,
                name: data.name.trim(),
                course: data.course.trim(),
                year: data.year
            };

            students.push(newStudent);
            sendJson(response, 201, newStudent);
        } catch (error) {
            sendJson(response, 400, { message: error.message });
        }
        return;
    }

    // PUT /api/students/:id — update an existing student.
    if (request.method === "PUT" && hasId) {
        const student = students.find(item => item.id === id);

        if (!student) {
            sendJson(response, 404, { message: "Student not found." });
            return;
        }

        try {
            const data = await readJsonBody(request);

            if (data.name !== undefined &&
                (typeof data.name !== "string" || !data.name.trim())) {
                sendJson(response, 400, { message: "Name must be a non-empty string." });
                return;
            }
            if (data.course !== undefined &&
                (typeof data.course !== "string" || !data.course.trim())) {
                sendJson(response, 400, { message: "Course must be a non-empty string." });
                return;
            }
            if (data.year !== undefined &&
                (!Number.isInteger(data.year) || data.year < 1)) {
                sendJson(response, 400, { message: "Year must be a positive whole number." });
                return;
            }

            if (data.name !== undefined) student.name = data.name.trim();
            if (data.course !== undefined) student.course = data.course.trim();
            if (data.year !== undefined) student.year = data.year;

            sendJson(response, 200, student);
        } catch (error) {
            sendJson(response, 400, { message: error.message });
        }
        return;
    }

    // DELETE /api/students/:id — remove a student.
    if (request.method === "DELETE" && hasId) {
        const index = students.findIndex(item => item.id === id);

        if (index === -1) {
            sendJson(response, 404, { message: "Student not found." });
            return;
        }

        const deletedStudent = students.splice(index, 1)[0];
        sendJson(response, 200, {
            message: "Student deleted successfully.",
            student: deletedStudent
        });
        return;
    }

    // A known endpoint with an unsupported HTTP method.
    sendJson(response, 405, { message: "Method not allowed for this endpoint." });
});

server.listen(PORT, () => {
    console.log(`Students REST API is running at http://localhost:${PORT}`);
    console.log(`Available endpoint: /api/${RESOURCE}`);
    console.log("Press Ctrl + C to stop the server.");
});
