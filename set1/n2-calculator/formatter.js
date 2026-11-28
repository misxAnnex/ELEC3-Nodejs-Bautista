// Turns the result into a clear message.

function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "x",
        divide: "/",
        average: "average of"
    };

    if (operation === "average") {
        return `The average of ${numbers.join(", ")} is ${result}`;
    }

    return `${numbers.join(` ${symbols[operation]} `)} = ${result}`;
}

module.exports = formatResult;
