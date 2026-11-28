# Node.js | Self-Paced Learning

This repository contains my laboratory activities for ELEC 3 – Node.js. It includes Node.js programs, sample outputs, and documentation for the assigned activities.

## Student Details

- **Full Name:** Jay-Anne Bautista
- **Year and Section:** IV-BSIT-A
- **Subject:** ELEC 3 – Node.js

---

## Set 1 – Laboratory Activities

### Activity N1: Project Setup and Package Management

A Node.js project initialized with npm, with packages installed as a regular dependency and a development dependency. It includes a start script that prints a greeting with my name.

**Activity Folder:** [N1 Files](set1/n1-setup/)

**Execution Command:**
```bash
cd set1/n1-setup
npm install
npm start
```

**Sample Outputs:**

**Node.js and npm Version Check**

![Version Check](set1/n1-setup/screenshots/n1_version-verification.png)

**Finished package.json**

![package.json](set1/n1-setup/screenshots/n1_package-json.png)

**npm start Output**

![npm start](set1/n1-setup/screenshots/n1-npm-start.png)

---

### Activity N2: Modular Calculator

A command-line calculator split into separate modules: operations.js for the math, formatter.js for displaying results, and index.js for reading the input. It shows clear error messages for division by zero and unknown operations.

**Activity Folder:** [N2 Files](set1/n2-calculator/)

**Execution Command:**
```bash
cd set1/n2-calculator
node index.js add 12 8
```

**Sample Outputs:**

**All Operations**

![All Operations](set1/n2-calculator/screenshots/N2-Operations.png)

**Division by Zero and Unknown Operation**

![Error Cases](set1/n2-calculator/screenshots/N2-Error.png)

---

### Activity N3: File Manager with fs and path

A command-line file manager that can create, read, update, delete, and list text files stored in the files folder. It uses the fs and path modules and shows a message instead of crashing when a file does not exist.

**Activity Folder:** [N3 Files](set1/n3-file-manager/)

**Execution Command:**
```bash
cd set1/n3-file-manager
node index.js list
```

**Sample Output:**

**Create, Read, Update, Delete, and List**

![File Manager](set1/n3-file-manager/screenshots/N3-Results.png)

---

## Topics Covered

- Installing Node.js and npm
- package.json and dependencies
- Custom and built-in modules
- Command-line arguments (process.argv)
- File System (fs) and path modules
- Error handling

## Tools and Learning Materials

- Node.js and npm
- Visual Studio Code
- Git and GitHub
- [Node.js Crash Course by Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
