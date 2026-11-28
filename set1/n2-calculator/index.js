const operations = require("./operations");
const formatResult = require("./formatter");
const path = require("path"); // Built-in Node.js module

const [, , operation, ...inputNumbers] = process.argv;
const validOperations = ["add", "subtract", "multiply", "divide", "average"];

if (!operation || inputNumbers.length === 0) {
    console.log("Usage: node index.js <operation> <number1> <number2> ...");
    console.log("Operations: add, subtract, multiply, divide, average");
    process.exit(1);
}

if (!validOperations.includes(operation)) {
    console.error(`Error: Unknown operation "${operation}".`);
    console.error("Use: add, subtract, multiply, divide, or average.");
    process.exit(1);
}

if (inputNumbers.some(value => value.trim() === "" || !Number.isFinite(Number(value)))) {
    console.error("Error: Please enter valid numbers.");
    process.exit(1);
}

const numbers = inputNumbers.map(Number);

if (operation !== "average" && numbers.length < 2) {
    console.error("Error: Please enter at least two numbers.");
    process.exit(1);
}

try {
    const result = operations[operation](numbers);
    console.log(`[${path.basename(__filename)}] ${formatResult(operation, numbers, result)}`);
} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
}
