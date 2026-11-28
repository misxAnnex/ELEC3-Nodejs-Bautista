// Math functions used by the calculator.

function add(numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

function subtract(numbers) {
    return numbers.slice(1).reduce((result, number) => result - number, numbers[0]);
}

function multiply(numbers) {
    return numbers.reduce((total, number) => total * number, 1);
}

function divide(numbers) {
    if (numbers.slice(1).some(number => number === 0)) {
        throw new Error("Cannot divide by zero.");
    }

    return numbers.slice(1).reduce((result, number) => result / number, numbers[0]);
}

function average(numbers) {
    return add(numbers) / numbers.length;
}

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};
