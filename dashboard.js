// Dashboard page: read student records saved by students.js.
const STORAGE_KEY = "beginnerStudentErpStudents";

let students = [];
try {
  students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
  console.error("Unable to load student records:", error);
}

document.getElementById("totalCount").textContent = students.length;
document.getElementById("csCount").textContent = students.filter(s => s.department === "Computer Science").length;
document.getElementById("otherCount").textContent = students.filter(s => s.department !== "Computer Science").length;

const recentBody = document.getElementById("recentStudents");
recentBody.innerHTML = "";
const recentStudents = students.slice(-5).reverse();

if (recentStudents.length === 0) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 4;
  cell.className = "empty";
  cell.textContent = "No student records yet. Add your first student from the Students page.";
  row.appendChild(cell);
  recentBody.appendChild(row);
} else {
  recentStudents.forEach(student => {
    const row = document.createElement("tr");
    [student.registerNo, student.fullName, student.department, student.year + (student.year === "1" ? "st" : student.year === "2" ? "nd" : student.year === "3" ? "rd" : "th") + " Year"].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    recentBody.appendChild(row);
  });
}
