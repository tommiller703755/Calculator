// Create containers for the input numbers and method
let inputValue1 = "";
let inputValue2 = "";
let method = "";
let inputCounter = 0;

// Create the basic arithmetic functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(operation, a, b) {
    if (operation == "add")      { return add(a, b); }
    if (operation == "subtract") { return subtract(a, b); }
    if (operation == "multiply") { return multiply(a, b); }
    if (operation == "divide")   { return divide(a, b); }
}

// Generic functions for collecting input
function takeNumberInput(a) {
    if (inputCounter == 0) {
        inputValue1 += a;
    } else if (inputCounter == 1) {
        inputValue2 += a;
    }
    console.log("User entered: " + a);
}

function takeMethodInput(operation) {
    if (method == "") {
        method = operation;
        inputCounter += 1;
    } else {
        inputValue1 = operate(method, parseInt(inputValue1), parseInt(inputValue2)).toString();
        console.log("Output values: " + inputValue1);
        method = operation;
    }
}

function clear() {
    inputValue1 = "";
    inputValue2 = "";
    inputCounter = 0;
    method = "";
}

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
const clearButton = document.getElementById("clear")

// Get the DOM object for the output window
const output = document.getElementById("output");

// Create event listeners
oneButton.addEventListener("click", takeNumberInput("1"));
twoButton.addEventListener("click", takeNumberInput("2"));
threeButton.addEventListener("click", takeNumberInput("3"));

fourButton.addEventListener("click", takeNumberInput("4"));
fiveButton.addEventListener("click", takeNumberInput("5"));
sixButton.addEventListener("click", takeNumberInput("6"));

sevenButton.addEventListener("click", takeNumberInput("7"));
eightButton.addEventListener("click", takeNumberInput("8"));
nineButton.addEventListener("click", takeNumberInput("9"));

decimalButton.addEventListener("click", takeNumberInput("."))

addButton.addEventListener("click", takeNumberInput("add"));
subButton.addEventListener("click", takeMethodInput("subtract"));
multiplyButton.addEventListener("click", takeMethodInput("multiply"));
divideButton.addEventListener("click", takeMethodInput("divide"));