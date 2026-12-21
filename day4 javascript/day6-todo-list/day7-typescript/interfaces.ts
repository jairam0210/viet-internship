
interface Student {
    name: string;
    age: number;
    course: string;
    skills: string[];
}

const student1: Student = {
    name: "Jairam",
    age: 20,
    course: "CSE",
    skills: ["HTML", "CSS", "JavaScript"]
};

console.log("Student Details:");
console.log("Name:", student1.name);
console.log("Age:", student1.age);
console.log("Course:", student1.course);
console.log("Skills:", student1.skills);
