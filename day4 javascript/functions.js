
// JavaScript Functions Exercise

// Simple Function
function greet() {
    console.log("Welcome to JavaScript!");
}

greet();

// Function with Parameters
function add(a, b) {
    return a + b;
}

let sum = add(10, 20);
console.log("Addition:", sum);

// Subtraction Function
function subtract(a, b) {
    return a - b;
}

console.log("Subtraction:", subtract(20, 10));

// Multiplication Function
function multiply(a, b) {
    return a * b;
}

console.log("Multiplication:", multiply(5, 4));

// Arrow Function
const square = (number) => {
    return number * number;
};

console.log("Square:", square(5));
