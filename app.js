const STORAGE_KEY = "sms-student-records";
const form = document.querySelector("#student-form");
const list = document.querySelector("#student-list");
const searchInput = document.querySelector("#search");
const courseFilter = document.querySelector("#course-filter");
const message = document.querySelector("#form-message");
let students = loadStudents();

function loadStudents() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function safe(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function updateDashboard() {
  document.querySelector("#total-count").textContent = students.length;
  document.querySelector("#course-count").textContent = new Set(students.map(s => s.course.toLowerCase())).size;
  document.querySelector("#year-count").textContent = new Set(students.map(s => s.year)).size;
}

function updateCourseFilter() {
  const previous = courseFilter.value;
  const courses = [...new Set(students.map(s => s.course))].sort();
  courseFilter.innerHTML = '<option value="">All courses</option>' +
    courses.map(course => `<option value="${safe(course)}">${safe(course)}</option>`).join("");
  courseFilter.value = courses.includes(previous) ? previous : "";
}

function renderStudents() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCourse = courseFilter.value;
  const visible = students.filter(student => {
    const matchesText = [student.name, student.email, student.course, student.year]
      .some(value => value.toLowerCase().includes(query));
    return matchesText && (!selectedCourse || student.course === selectedCourse);
  });

  list.innerHTML = visible.length ? visible.map(student => `
    <tr>
      <td><span class="student-name">${safe(student.name)}</span><br><span class="muted">ID: ${safe(student.id.slice(0, 8))}</span></td>
      <td>${safe(student.email)}</td><td>${safe(student.course)}</td><td>${safe(student.year)}</td>
      <td><div class="actions">
        <button class="edit" type="button" data-action="edit" data-id="${safe(student.id)}">Edit</button>
        <button class="delete" type="button" data-action="delete" data-id="${safe(student.id)}">Delete</button>
      </div></td>
    </tr>`).join("") : '<tr><td colspan="5" class="empty">No matching student records.</td></tr>';

  updateDashboard();
  updateCourseFilter();
}

function resetForm() {
  form.reset();
  document.querySelector("#student-id").value = "";
  document.querySelector("#form-title").textContent = "Add a student";
  document.querySelector("#save-button").textContent = "Add student";
  document.querySelector("#cancel-button").hidden = true;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const id = document.querySelector("#student-id").value;
  const record = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    course: document.querySelector("#course").value.trim(),
    year: document.querySelector("#year").value
  };

  if (!record.name || !record.email || !record.course || !record.year) {
    message.textContent = "Please complete every field.";
    return;
  }
  const duplicate = students.some(s => s.email.toLowerCase() === record.email.toLowerCase() && s.id !== id);
  if (duplicate) {
    message.textContent = "A student with this email already exists.";
    return;
  }

  if (id) {
    students = students.map(s => s.id === id ? record : s);
    message.textContent = "Student record updated successfully.";
  } else {
    students.push(record);
    message.textContent = "Student added successfully.";
  }
  saveStudents();
  resetForm();
  renderStudents();
});

list.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const student = students.find(s => s.id === button.dataset.id);
  if (!student) return;

  if (button.dataset.action === "edit") {
    document.querySelector("#student-id").value = student.id;
    document.querySelector("#name").value = student.name;
    document.querySelector("#email").value = student.email;
    document.querySelector("#course").value = student.course;
    document.querySelector("#year").value = student.year;
    document.querySelector("#form-title").textContent = "Edit student";
    document.querySelector("#save-button").textContent = "Save changes";
    document.querySelector("#cancel-button").hidden = false;
    message.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (button.dataset.action === "delete") {
    if (!window.confirm(`Delete the record for ${student.name}?`)) return;
    students = students.filter(s => s.id !== student.id);
    saveStudents();
    message.textContent = "Student record deleted.";
    renderStudents();
  }
});

document.querySelector("#cancel-button").addEventListener("click", resetForm);
searchInput.addEventListener("input", renderStudents);
courseFilter.addEventListener("change", renderStudents);
renderStudents();

// Export the complete directory as a spreadsheet-friendly CSV file.
function csvCell(value) {
  return '"' + String(value ?? '').replace(/"/g, '""') + '"';
}

document.querySelector("#export-csv").addEventListener("click", () => {
  const columns = ["Name", "Email", "Course", "Academic Year"];
  const rows = students.map(student => [
    student.name, student.email, student.course, student.year
  ]);
  const csv = [columns, ...rows].map(row => row.map(csvCell).join(",")).join("\\r\\n");
  const blob = new Blob(["\\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "student-records.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  message.textContent = `Exported ${students.length} student record(s).`;
});
