
// JavaScript Arrays Exercise

let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log("Fruits:", fruits);

// Access Array Elements
console.log("First Fruit:", fruits[0]);
console.log("Second Fruit:", fruits[1]);

// Add Element
fruits.push("Grapes");
console.log("After Adding:", fruits);

// Remove Element
fruits.pop();
console.log("After Removing:", fruits);

// Array Length
console.log("Array Length:", fruits.length);

// Loop Through Array
console.log("All Fruits:");

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
