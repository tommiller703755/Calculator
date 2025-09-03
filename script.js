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

// Create containers for the input numbers and method
let input_array = [];
let method;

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