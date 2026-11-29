// Student records page - beginner-friendly CRUD using localStorage.
const STORAGE_KEY = "beginnerStudentErpStudents";
const form = document.getElementById("studentForm");
const modal = document.getElementById("studentModal");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

let students = loadStudents();

function loadStudents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Could not read saved student data:", error);
    return [];
  }
}
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}
function clearErrors() {
  document.querySelectorAll(".error").forEach(item => item.textContent = "");
}
function setError(field, message) {
  document.getElementById(field + "Error").textContent = message;
}
function openModal(student = null) {
  form.reset();
  clearErrors();
  document.getElementById("studentId").value = student ? student.id : "";
  document.getElementById("formTitle").textContent = student ? "Edit student" : "Add student";
  if (student) {
    document.getElementById("registerNo").value = student.registerNo;
    document.getElementById("fullName").value = student.fullName;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("department").value = student.department;
    document.getElementById("year").value = student.year;
  }
  modal.classList.remove("hidden");
  document.getElementById("registerNo").focus();
}
function closeModal() {
  modal.classList.add("hidden");
  form.reset();
  clearErrors();
}
function getFormData() {
  return {
    registerNo: document.getElementById("registerNo").value.trim().toUpperCase(),
    fullName: document.getElementById("fullName").value.trim().replace(/\s+/g, " "),
    email: document.getElementById("email").value.trim().toLowerCase(),
    phone: document.getElementById("phone").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value
  };
}
function validateStudent(data, editingId) {
  clearErrors();
  let valid = true;
  if (!/^[A-Za-z0-9-]{3,20}$/.test(data.registerNo)) {
    setError("registerNo", "Use 3–20 letters, numbers or hyphens."); valid = false;
  } else if (students.some(s => s.registerNo.toLowerCase() === data.registerNo.toLowerCase() && s.id !== editingId)) {
    setError("registerNo", "This register number already exists."); valid = false;
  }
  if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(data.fullName)) {
    setError("fullName", "Enter a valid name (letters only)."); valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    setError("email", "Enter a valid email address."); valid = false;
  } else if (students.some(s => s.email.toLowerCase() === data.email.toLowerCase() && s.id !== editingId)) {
    setError("email", "This email is already registered."); valid = false;
  }
  if (!/^[6-9]\d{9}$/.test(data.phone)) {
    setError("phone", "Enter a valid 10-digit Indian mobile number."); valid = false;
  }
  if (!data.department) { setError("department", "Please select a department."); valid = false; }
  if (!["1", "2", "3", "4"].includes(data.year)) { setError("year", "Please select an academic year."); valid = false; }
  return valid;
}
function renderStudents() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(student =>
    [student.registerNo, student.fullName, student.email, student.department].some(value => value.toLowerCase().includes(query))
  );
  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("csCount").textContent = students.filter(s => s.department === "Computer Science").length;
  document.getElementById("otherCount").textContent = students.filter(s => s.department !== "Computer Science").length;
  tableBody.innerHTML = "";
  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6; cell.className = "empty";
    cell.textContent = students.length ? "No matching students found." : "No students added yet. Select “Add student” to begin.";
    row.appendChild(cell); tableBody.appendChild(row); return;
  }
  filtered.forEach(student => {
    const row = document.createElement("tr");
    const yearLabel = student.year + (student.year === "1" ? "st" : student.year === "2" ? "nd" : student.year === "3" ? "rd" : "th") + " Year";
    [student.registerNo, student.fullName, student.email, student.department, yearLabel].forEach(value => {
      const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell);
    });
    const actions = document.createElement("td");
    const edit = document.createElement("button");
    edit.type = "button"; edit.className = "action-btn"; edit.textContent = "Edit";
    edit.addEventListener("click", () => openModal(student));
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "action-btn delete-btn"; remove.textContent = "Delete";
    remove.addEventListener("click", () => deleteStudent(student.id));
    actions.append(edit, remove); row.appendChild(actions); tableBody.appendChild(row);
  });
}
function deleteStudent(id) {
  const student = students.find(s => s.id === id);
  if (student && confirm(`Delete ${student.fullName}'s record? This cannot be undone.`)) {
    students = students.filter(s => s.id !== id);
    saveStudents(); renderStudents(); showToast("Student record deleted.");
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = getFormData();
  const editingId = document.getElementById("studentId").value;
  if (!validateStudent(data, editingId)) return;
  if (editingId) {
    students = students.map(s => s.id === editingId ? { ...s, ...data } : s);
    showToast("Student details updated.");
  } else {
    students.push({ id: Date.now().toString(), ...data });
    showToast("Student added successfully.");
  }
  saveStudents(); renderStudents(); closeModal();
});
document.getElementById("addStudentBtn").addEventListener("click", () => openModal());
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelBtn").addEventListener("click", closeModal);
searchInput.addEventListener("input", renderStudents);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
});
renderStudents();
