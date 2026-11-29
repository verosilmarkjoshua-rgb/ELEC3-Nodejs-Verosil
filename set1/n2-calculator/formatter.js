
// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "×",
        divide: "÷"
    };

    if (operation === "average") {
        return `Average of ${numbers.join(", ")} = ${result}`;
    }

    const symbol = symbols[operation];

    return `${numbers[0]} ${symbol} ${numbers[1]} = ${result}`;
}

module.exports = formatResult;
