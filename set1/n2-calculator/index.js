
// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

const operations = require("./operations");
const formatResult = require("./formatter");
const os = require("os");

const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);

console.log("===== MODULAR CALCULATOR =====");
console.log("Operating System:", os.platform());

try {
    if (!operation) {
        throw new Error("Please provide an operation.");
    }

    if (!["add", "subtract", "multiply", "divide", "average"].includes(operation)) {
        throw new Error("Unknown operation: " + operation);
    }

    if (numbers.length === 0 || numbers.some(number => !Number.isFinite(number))) {
        throw new Error("Please provide valid numbers.");
    }

    if (operation !== "average" && numbers.length !== 2) {
        throw new Error("This operation requires exactly two numbers.");
    }

    let result;

    switch (operation) {
        case "add":
            result = operations.add(numbers[0], numbers[1]);
            break;

        case "subtract":
            result = operations.subtract(numbers[0], numbers[1]);
            break;

        case "multiply":
            result = operations.multiply(numbers[0], numbers[1]);
            break;

        case "divide":
            result = operations.divide(numbers[0], numbers[1]);
            break;

        case "average":
            result = operations.average(numbers);
            break;
    }

    console.log(formatResult(operation, numbers, result));

} catch (error) {
    console.log("Error:", error.message);
}
