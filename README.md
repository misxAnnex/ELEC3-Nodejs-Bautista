# ELEC 3 – Node.js | Self-Paced Learning

This repository contains my laboratory activities for ELEC 3 – Node.js.

- **Full Name:** Jay-Anne Bautista
- **Year and Section:** IV-BSIT-A
- **Course:** ELEC 3 – Node.js

---

## Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Project Setup and Package Management (npm, dependencies) | [set1/n1-setup](set1/n1-setup/) |
| N2 | Modular Calculator (custom modules, `process.argv`) | [set1/n2-calculator](set1/n2-calculator/) |
| N3 | File Manager with `fs` and `path` | [set1/n3-file-manager](set1/n3-file-manager/) |
| N4 | Basic HTTP Server | [set2/n4-server](set2/n4-server/) |
| N5 | REST-style API | [set2/n5-api](set2/n5-api/) |
| N6 | Middleware and API Testing | [set2/n6-middleware](set2/n6-middleware/) |

---

## Set 1

### N1: Project Setup and Package Management
A Node.js project initialized with npm, with packages installed as a regular dependency and a development dependency. It includes a start script that prints a greeting with my name.

**Run:**
```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshots:**

![N1 version check](set1/n1-setup/screenshots/n1_version-verification.png)
![N1 package.json](set1/n1-setup/screenshots/n1_package-json.png)
![N1 npm start](set1/n1-setup/screenshots/n1-npm-start.png)

### N2: Modular Calculator
A command-line calculator split into separate modules: `operations.js` for the math, `formatter.js` for displaying results, and `index.js` for reading the input. It shows clear error messages for division by zero and unknown operations.

**Run:**
```bash
cd set1/n2-calculator
node index.js add 12 8
```

**Screenshots:**

![N2 all operations](set1/n2-calculator/screenshots/N2-Operations.png)
![N2 division by zero and unknown operation](set1/n2-calculator/screenshots/N2-Error.png)

### N3: File Manager with fs and path
A command-line file manager that can create, read, update, delete, and list text files stored in the `files` folder. It uses the `fs` and `path` modules and shows a message instead of crashing when a file does not exist.

**Run:**
```bash
cd set1/n3-file-manager
node index.js list
```

**Screenshot:**

![N3 create, read, update, delete, and list](set1/n3-file-manager/screenshots/N3-Results.png)

---

## Set 2

### N4: Basic HTTP Server
This activity demonstrates a basic web server built with Node.js' built-in `http` module. It runs on port 8000 and serves HTML pages for `/`, `/about`, and `/contact`. Any other URL returns a 404 page, and any method other than GET returns 405.

**Run:**
```bash
cd set2/n4-server
npm start
```

Then open `http://localhost:8000/`, `/about`, `/contact`, or any other path to see the 404 page.

**Screenshots:**

![N4 home page](set2/n4-server/screenshots/N4_01_Home.png)
![N4 about page](set2/n4-server/screenshots/N4_02_About.png)
![N4 contact page](set2/n4-server/screenshots/N4_03_Contact.png)
![N4 404 page](set2/n4-server/screenshots/N4_04_404.png)

### N5: REST-style API
This activity demonstrates a Students REST API built with the `http` module. Data is kept in an in-memory array, all responses are JSON, and the API supports `GET`, `POST`, `PUT`, and `DELETE` on `/api/students` and `/api/students/:id`. Invalid input returns 400, a missing endpoint or student returns 404, and an unsupported method returns 405.

**Run:**
```bash
cd set2/n5-api
npm start
```

**Screenshots:**

![N5 GET all](set2/n5-api/screenshots/N5_01_GET_All.png)
![N5 GET one](set2/n5-api/screenshots/N5_02_GET_One.png)
![N5 POST](set2/n5-api/screenshots/N5_03_POST.png)
![N5 PUT](set2/n5-api/screenshots/N5_04_PUT.png)
![N5 DELETE](set2/n5-api/screenshots/N5_05_DELETE.png)
![N5 404](set2/n5-api/screenshots/N5_06_404.png)

### N6: Middleware and API Testing
This activity extends the Students API with two custom middleware functions: `loggerMiddleware` logs the date/time, method, and URL of every request, and `jsonMiddleware` sets the JSON `Content-Type` header. Each calls `next()` to continue to the next middleware and then the route handler. All five methods were tested with Thunder Client / Postman. Written answers are in [N6_answers.docx](set2/n6-middleware/N6_answers.docx).

**Run:**
```bash
cd set2/n6-middleware
npm start
```

**Screenshots:**

![N6 GET all](set2/n6-middleware/screenshots/N6_01_GET_All.png)
![N6 GET one](set2/n6-middleware/screenshots/N6_02_GET_ONE.png)
![N6 POST](set2/n6-middleware/screenshots/N6_03_POST.png)
![N6 PUT](set2/n6-middleware/screenshots/N6_04_PUT.png)
![N6 DELETE](set2/n6-middleware/screenshots/N6_05_DELETE.png)
![N6 logger output](set2/n6-middleware/screenshots/N6_06_Logger.png)

---

## Topics Covered

### Set 1
- Installing Node.js and npm
- `package.json` and dependencies
- Custom and built-in modules
- Command-line arguments (`process.argv`)
- File System (`fs`) and `path` modules
- Error handling

### Set 2
- Creating an HTTP server with the `http` module
- Routing and HTTP status codes
- REST-style API with JSON responses
- CRUD with GET, POST, PUT, and DELETE
- Custom middleware and `next()`
- API testing with Thunder Client / Postman

## Tools and Learning Materials

- Node.js and npm
- Visual Studio Code
- Thunder Client / Postman
- Git and GitHub
- [Node.js Crash Course by Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
