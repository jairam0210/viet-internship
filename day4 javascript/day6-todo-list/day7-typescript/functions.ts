
function addNumbers(a: number, b: number): number {
    return a + b;
}

function greetStudent(name: string): string {
    return "Hello " + name + "! Welcome to TypeScript.";
}

function calculateMarks(marks: number[]): number {
    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    return total;
}

console.log("Addition:", addNumbers(10, 20));
console.log(greetStudent("Jairam"));
console.log("Total Marks:", calculateMarks([80, 90, 85]));
