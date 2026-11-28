const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

function getFilePath(fileName) {
    // Only allow a file name, not a path to another folder.
    if (!fileName || path.basename(fileName) !== fileName) {
        throw new Error("Please enter a valid file name.");
    }

    return path.join(filesFolder, fileName);
}

async function main() {
    const [, , command, fileName, ...contentParts] = process.argv;
    const content = contentParts.join(" ");

    await fs.promises.mkdir(filesFolder, { recursive: true });

    try {
        switch (command) {
            case "create": {
                if (!fileName || !content) {
                    console.log('Usage: node index.js create <fileName> "content"');
                    return;
                }

                const filePath = getFilePath(fileName);
                await fs.promises.writeFile(filePath, content, "utf8");
                console.log(`File created: ${filePath}`);
                break;
            }

            case "read": {
                if (!fileName) {
                    console.log("Usage: node index.js read <fileName>");
                    return;
                }

                const filePath = getFilePath(fileName);
                const data = await fs.promises.readFile(filePath, "utf8");
                console.log(data);
                break;
            }

            case "update": {
                if (!fileName || !content) {
                    console.log('Usage: node index.js update <fileName> "text to append"');
                    return;
                }

                const filePath = getFilePath(fileName);
                await fs.promises.appendFile(filePath, content, "utf8");
                console.log(`File updated: ${filePath}`);
                break;
            }

            case "delete": {
                if (!fileName) {
                    console.log("Usage: node index.js delete <fileName>");
                    return;
                }

                const filePath = getFilePath(fileName);
                await fs.promises.unlink(filePath);
                console.log(`File deleted: ${filePath}`);
                break;
            }

            case "list": {
                const entries = await fs.promises.readdir(filesFolder);
                const textFiles = entries.filter(name =>
                    name.toLowerCase().endsWith(".txt")
                );

                if (textFiles.length === 0) {
                    console.log("There are no text files in the files folder.");
                    return;
                }

                for (const name of textFiles) {
                    const filePath = path.join(filesFolder, name);
                    const extension = path.extname(name);
                    const data = await fs.promises.readFile(filePath, "utf8");

                    console.log("------------------------------");
                    console.log(`Full path: ${filePath}`);
                    console.log(`File name: ${path.basename(name)}`);
                    console.log(`Extension: ${extension}`);
                    console.log(`Contents: ${data}`);
                }
                break;
            }

            default:
                console.log("Available commands: create, read, update, delete, list");
                console.log('Example: node index.js create notes.txt "Hello"');
        }
    } catch (error) {
        if (error.code === "ENOENT") {
            console.error(`Error: The file "${fileName}" does not exist.`);
        } else if (error.code === "EEXIST") {
            console.error(`Error: The file "${fileName}" already exists.`);
        } else {
            console.error(`Error: ${error.message}`);
        }
        process.exitCode = 1;
    }
}

main();
