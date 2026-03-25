
// Student data
let students = [
    { id: 1, name: "Amina", marks: 85 },
    { id: 2, name: "Rahul", marks: 60 },
    { id: 3, name: "John", marks: 45 }
];

// 1️⃣ Add Student
function addStudent(id, name, marks) {
    students.push({ id, name, marks });
    console.log("Student added!");
}

// 2️⃣ Show All Students
function showStudents() {
    console.log("\nAll Students:");
    students.forEach(student => {
        console.log(student);
    });
}

// 3️⃣ Find Passed Students
function passedStudents() {
    let passed = students.filter(s => s.marks >= 50);
    console.log("\nPassed Students:");
    console.log(passed);
}

// 4️⃣ Calculate Average Marks
function averageMarks() {
    let total = students.reduce((sum, s) => sum + s.marks, 0);
    let avg = total / students.length;
    console.log("\nAverage Marks:", avg);
}

// ===============================
// Run Functions
// ===============================

addStudent(4, "Fathima", 90);
showStudents();
passedStudents();
averageMarks();