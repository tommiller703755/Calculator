// Create containers for the input numbers and method
let numberOne = "";
let numberTwo = "";
let currentOperator = "";

// Get the DOM objects of all buttons
const oneButton = document.getElementById("one");
const twoButton = document.getElementById("two");
const threeButton = document.getElementById("three");

const fourButton = document.getElementById("four");
const fiveButton = document.getElementById("five");
const sixButton = document.getElementById("six");

const sevenButton = document.getElementById("seven");
const eightButton = document.getElementById("eight");
const nineButton = document.getElementById("nine");

const addButton = document.getElementById("plus");
const subButton = document.getElementById("minus");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");

const equalButton = document.getElementById("equals");
const decimalButton = document.getElementById("decimal");
const clearButton = document.getElementById("clear");

// Get the DOM object for the output window
const output = document.getElementById("output");

// Create the basic arithmetic functions
function add(a, b) {
    return parseFloat(a) + parseFloat(b);
}

function subtract(a, b) {
    return parseFloat(a) - parseFloat(b);
}

function multiply(a, b) {
    return (parseFloat(a) * parseFloat(b)).toFixed(2);
}

function divide(a, b) {
    return (parseFloat(a) / parseFloat(b)).toFixed(2);
}

function operate(operation, a, b) {
    if (operation == "+") { return add(a, b); }
    if (operation == "-") { return subtract(a, b); }
    if (operation == "*") { return multiply(a, b); }
    if (operation == "/") { return divide(a, b); }
}

// Generic functions for collecting input
function takeNumberInput(a) {
    if (currentOperator == "") {
        numberOne += a;
        output.textContent = numberOne;
    } else {
        numberTwo += a;
        output.textContent = `${numberOne} ${currentOperator} ${numberTwo}`;
    }
}

function takeMethodInput(operator) {
    if (currentOperator == "") {
        currentOperator = operator;
        output.textContent += operator;
    } else {
        switch(currentOperator) {
            case ("+"):
                numberOne = add(numberOne, numberTwo);
                console.log("adding numbers");
                break;
            case ("-"):
                numberOne = subtract(numberOne, numberTwo);
                console.log("subtract numbers");
                break;
            case ("*"):
                numberOne = multiply(numberOne, numberTwo);
                console.log("multiply numbers");
                break;
            case ("/"):
                numberOne = divide(numberOne, numberTwo);
                console.log("divide numbers");
                break;
            default:
                break;
        }
        numberTwo = "";
        if (operator != "=") {
            currentOperator = operator;
            output.textContent = `${numberOne} ${operator}`;
        } else {
            currentOperator = "";
            output.textContent = `${numberOne}`;
        }

    }
}

function clear() {
    numberOne = "";
    numberTwo = "";
    currentOperator = "";
    output.textContent = "0";
}

// Create event listeners
oneButton.addEventListener("click", () => {
    takeNumberInput("1");
});
twoButton.addEventListener("click", () => {
    takeNumberInput("2");
});
threeButton.addEventListener("click", () => {
    takeNumberInput("3");
});

fourButton.addEventListener("click", () => {
    takeNumberInput("4");
});
fiveButton.addEventListener("click", () => {
    takeNumberInput("5");
});
sixButton.addEventListener("click", () => {
    takeNumberInput("6")
});

sevenButton.addEventListener("click", () => {
    takeNumberInput("7");
});
eightButton.addEventListener("click", () => {
    takeNumberInput("8");
});
nineButton.addEventListener("click", () => {
    takeNumberInput("9");
});

decimalButton.addEventListener("click", () => {
    takeNumberInput(".");
})

addButton.addEventListener("click", () => {
    takeMethodInput("+");
});
subButton.addEventListener("click", () => {
    takeMethodInput("-");
});
multiplyButton.addEventListener("click", () => {
    takeMethodInput("*");
});
divideButton.addEventListener("click", () => {
    takeMethodInput("/");
});
equalButton.addEventListener("click", () => {
    takeMethodInput("=");
})

// Reset everything when the player presses the clear button
clearButton.addEventListener("click", () => {
    // Create containers for the input numbers and method
    clear();
});