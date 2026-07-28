const students = [
    { id: 101, name: "Aman", marks: 82, course: "Java" },
    { id: 102, name: "Priya", marks: 95, course: "Python" },
    { id: 103, name: "Rahul", marks: 67, course: "Java" },
    { id: 104, name: "Neha", marks: 76, course: "Web" },
    { id: 105, name: "Rohan", marks: 88, course: "Python" }
];

console.log("Original Student Data:");
console.log(students);

// =======================
// Task 1 - push()
// =======================

console.log("\n========== push() ==========");

students.push({
    id: 106,
    name: "Simran",
    marks: 91,
    course: "Java"
});

console.log("After push():");
console.log(students);

// =======================
// Task 2 - pop()
// =======================

console.log("\n========== pop() ==========");

const removedLast = students.pop();

console.log("Removed Student:");
console.log(removedLast);

// =======================
// Task 3 - unshift()
// =======================

console.log("\n========== unshift() ==========");

students.unshift({
    id: 100,
    name: "Ankit",
    marks: 80,
    course: "Web"
});

console.log(students);

// =======================
// Task 4 - shift()
// =======================

console.log("\n========== shift() ==========");

const removedFirst = students.shift();

console.log("Removed Student:");
console.log(removedFirst);

// =======================
// Task 5 - splice()
// =======================

console.log("\n========== splice() ==========");

const index = students.findIndex(student => student.id === 103);

students.splice(index, 1, {
    id: 107,
    name: "Karan",
    marks: 78,
    course: "Java"
});

console.log(students);

// =======================
// Task 6 - slice()
// =======================

console.log("\n========== slice() ==========");

const firstThree = students.slice(0, 3);

console.log("First Three Students:");
console.log(firstThree);

// =======================
// Task 7 - for...of
// =======================

console.log("\n========== for...of ==========");

for (const student of students) {
    console.log(`${student.name} - ${student.course} - ${student.marks}`);
}

// =======================
// Task 8 - forEach()
// =======================

console.log("\n========== forEach() ==========");

students.forEach(student => {
    console.log(student.name);
});

// =======================
// Task 9 - map()
// =======================

console.log("\n========== map() ==========");

const names = students.map(student => {
    return student.name;
});

console.log("Student Names:");
console.log(names);

// =======================
// Task 10 - filter()
// =======================

console.log("\n========== filter() ==========");

const toppers = students.filter(student => {
    return student.marks >= 80;
});

console.log("Students Scoring 80 or More:");
console.log(toppers);

// =======================
// Task 11 - reduce()
// =======================

console.log("\n========== reduce() ==========");

const totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

const averageMarks = totalMarks / students.length;

console.log("Total Marks:");
console.log(totalMarks);

console.log("Average Marks:");
console.log(averageMarks);

// =======================
// Task 12 - sort()
// =======================

console.log("\n========== sort() Ascending ==========");

const ascending = [...students];

ascending.sort((a, b) => {
    return a.marks - b.marks;
});

ascending.forEach(student => {
    console.log(student.marks);
});

console.log("\n========== sort() Descending ==========");

const descending = [...students];

descending.sort((a, b) => {
    return b.marks - a.marks;
});

descending.forEach(student => {
    console.log(student.marks);
});

// =======================
// Summary
// =======================

console.log("\n========== Summary ==========");

console.log("push()    -> Adds an element at the end.");
console.log("pop()     -> Removes the last element.");
console.log("unshift() -> Adds an element at the beginning.");
console.log("shift()   -> Removes the first element.");
console.log("splice()  -> Adds/Removes elements at any position.");
console.log("slice()   -> Creates a new array from part of an array.");
console.log("for...of  -> Iterates through array values.");
console.log("forEach() -> Executes a function for each element.");
console.log("map()     -> Creates a NEW transformed array.");
console.log("filter()  -> Returns elements satisfying a condition.");
console.log("reduce()  -> Converts the array into one value.");
console.log("sort()    -> Rearranges the array.");