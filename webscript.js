
// 1. Create an array with four student objects

let students = [
    { id: 101, name: "Ali", course: "JavaScript", marks: 85 },
    { id: 102, name: "Sara", course: "Python", marks: 72 },
    { id: 103, name: "Ahmed", course: "HTML", marks: 45 },
    { id: 104, name: "Ayesha", course: "CSS", marks: 90 }
];


// 2. Closure to count added records

function createRecordCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const recordCounter = createRecordCounter();


// 3. Function to add a student

function addStudent(student) {

    try {
        if (!student.id || student.id <= 0) {
            throw new Error("Please enter a valid Student ID.");
        }

        if (!student.name.trim()) {
            throw new Error("Student name is required.");
        }

        if (!student.course.trim()) {
            throw new Error("Course name is required.");
        }

        if (student.marks < 0 || student.marks > 100 ||
            student.marks === "") {
            throw new Error("Marks must be between 0 and 100.");
        }

        if (students.some(s => s.id === student.id)) {
            throw new Error("This Student ID already exists.");
        }

        students.push(student);

        recordCounter();

        document.getElementById("message").textContent =
            "Student added successfully!";

        document.getElementById("message").style.color = "green";

        displayStudents();

        return true;

    } catch (error) {

        document.getElementById("message").textContent =
            error.message;

        document.getElementById("message").style.color = "red";

        return false;
    }
}


// 4. Function to find student by ID

function findStudentById(id) {
    return students.find(student => student.id === id);
}


// 5. Display all student records

function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        let status = student.marks >= 50 ? "Pass" : "Fail";

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.marks}</td>
                <td>${status}</td>
            </tr>
        `;
    });

    // 6. Use filter() for passed students

    let passed = students.filter(student => student.marks >= 50);

    document.getElementById("passedStudents").innerHTML =
        passed.map(student =>
            `<li>${student.name} - ${student.marks} Marks</li>`
        ).join("");


    // 7. Use map() to get student names

    let names = students.map(student => student.name);

    document.getElementById("studentNames").textContent =
        names.join(", ");
}


// 8. Search student by ID

function searchStudent() {

    let id = Number(document.getElementById("searchId").value);

    let student = findStudentById(id);

    let result = document.getElementById("searchResult");

    if (student) {
        result.textContent =
            `Found: ${student.name}, Course: ${student.course}, Marks: ${student.marks}`;
    } else {
        result.textContent = "Student not found!";
    }
}


// 9. Handle form submission

document.getElementById("studentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let student = {
            id: Number(document.getElementById("studentId").value),
            name: document.getElementById("studentName").value.trim(),
            course: document.getElementById("studentCourse").value.trim(),
            marks: Number(document.getElementById("studentMarks").value)
        };

        if (addStudent(student)) {
            document.getElementById("studentForm").reset();
        }

    }
);


// 10. Display initial records

displayStudents();


// 11. Console testing

console.log("All Students:", students);

console.log(
    "Passed Students:",
    students.filter(student => student.marks >= 50)
);

console.log(
    "Student Names:",
    students.map(student => student.name)
);

console.log("Search Student:", findStudentById(102));

console.log("Initial records:", students.length);
