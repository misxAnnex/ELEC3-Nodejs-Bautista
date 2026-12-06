// Name: Jay-Anne Delos Reyes Bautista
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 6, 2026

const http = require("http");

const PORT = 8000;

// Sends an HTML response with the specified status code.
function sendPage(response, statusCode, title, content) {
    response.writeHead(statusCode, {
        "Content-Type": "text/html; charset=UTF-8"
    });

    response.end(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
        </head>
        <body>
            <h1>${title}</h1>
            ${content}
        </body>
        </html>
    `);
}

// Create the HTTP server and handle incoming requests.
const server = http.createServer((request, response) => {
    const requestedUrl = new URL(request.url, `http://${request.headers.host}`).pathname;

    if (request.method !== "GET") {
        sendPage(response, 405, "Method Not Allowed",
            "<p>This server only accepts GET requests.</p>");
    } else if (requestedUrl === "/") {
        sendPage(response, 200, "Home Page", `
            <p>Welcome to my Basic HTTP Server!</p>
            <p><strong>Name:</strong> Jay-Anne Delos Reyes Bautista</p>
            <p><strong>Section:</strong> IV-BSIT-A </p>
            <p>This is the home page of my N4 Node.js activity.</p>
        `);
    } else if (requestedUrl === "/about") {
        sendPage(response, 200, "About Me", `
            <p>Hello! I am a BS Information Technology student.</p>
            <p>I am learning Node.js and how to create web servers
            using the built-in HTTP module.</p>
        `);
    } else if (requestedUrl === "/contact") {
        sendPage(response, 200, "Contact Page", `
            <p>Thank you for visiting my website.</p>
            <p>You can contact me through my school or class communication channels.</p>
        `);
    } else {
        sendPage(response, 404, "404 - Page Not Found",
            "<p>Page not found</p>");
    }
});

// Start listening for incoming connections on port 8000.
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log("Press Ctrl + C to stop the server.");
});
