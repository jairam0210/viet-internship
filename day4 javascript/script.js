
// =====================================
// 1. VARIABLES
// =====================================

console.log("===== VARIABLES =====");

let name = "Jairam";
let age = 20;
let college = "VIET";
let branch = "CSE";

console.log("Name:", name);
console.log("Age:", age);
console.log("College:", college);
console.log("Branch:", branch);


// =====================================
// 2. IF ELSE CONDITIONS
// =====================================

console.log("===== IF ELSE =====");

let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


// =====================================
// 3. LOOPS
// =====================================

console.log("===== FOR LOOP =====");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("===== WHILE LOOP =====");

let number = 1;

while (number <= 5) {
    console.log(number);
    number++;
}


// =====================================
// 4. FUNCTIONS
// =====================================

console.log("===== FUNCTIONS =====");

function greet() {
    console.log("Hello! Welcome to JavaScript");
}

greet();

function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(10, 20);

console.log("Addition:", result);


// =====================================
// 5. ARRAYS
// =====================================

console.log("===== ARRAYS =====");

let subjects = ["HTML", "CSS", "JavaScript", "Python"];

console.log("First Subject:", subjects[0]);
console.log("Second Subject:", subjects[1]);

console.log("All Subjects:");

for (let i = 0; i < subjects.length; i++) {
    console.log(subjects[i]);
}


// =====================================
// 6. OBJECTS
// =====================================

console.log("===== OBJECTS =====");

let student = {
    name: "Jairam",
    age: 20,
    college: "VIET",
    branch: "CSE",
    skill: "Video and Image Editing"
};

console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("College:", student.college);
console.log("Branch:", student.branch);
console.log("Skill:", student.skill);


// =====================================
// END OF JAVASCRIPT TASK
// =====================================

console.log("===== TASK COMPLETED =====");
