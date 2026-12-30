const STORAGE_KEY = "sms-student-records";
const form = document.querySelector("#student-form");
const list = document.querySelector("#student-list");
const searchInput = document.querySelector("#search");
const courseFilter = document.querySelector("#course-filter");
const sortOrder = document.querySelector("#sort-order");
const message = document.querySelector("#form-message");
let students = loadStudents();
let currentPage = 1;
let pageSize = 10;

function loadStudents() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter(student =>
      student && typeof student.id === "string" &&
      typeof student.name === "string" &&
      typeof student.email === "string" &&
      typeof student.course === "string" &&
      typeof student.year === "string"
    ) : [];
  } catch {
    return [];
  }
}

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    return true;
  } catch {
    message.textContent = "Unable to save changes. Check browser storage availability and space.";
    return false;
  }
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
  const [sortField, sortDirection] = sortOrder.value.split("-");
  visible.sort((left, right) => {
    const comparison = left[sortField].localeCompare(right[sortField], undefined, { numeric: true, sensitivity: "base" });
    return sortDirection === "desc" ? -comparison : comparison;
  });

  const totalPages = Math.max(1, Math.ceil(visible.length / pageSize));
  currentPage = Math.min(currentPage, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const pageStudents = visible.slice(pageStart, pageStart + pageSize);
  document.querySelector("#page-summary").textContent = visible.length
    ? `Showing ${pageStart + 1}–${Math.min(pageStart + pageSize, visible.length)} of ${visible.length}`
    : "Showing 0–0 of 0";
  document.querySelector("#previous-page").disabled = currentPage <= 1;
  document.querySelector("#next-page").disabled = currentPage >= totalPages;

  list.innerHTML = pageStudents.length ? pageStudents.map(student => `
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
    name: document.querySelector("#name").value.trim().replace(/\\s+/g, " "),
    email: document.querySelector("#email").value.trim().toLowerCase(),
    course: document.querySelector("#course").value.trim().replace(/\\s+/g, " "),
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
  if (!saveStudents()) return;
  currentPage = 1;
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
    if (!saveStudents()) return;
    currentPage = 1;
    message.textContent = "Student record deleted.";
    renderStudents();
  }
});

document.querySelector("#cancel-button").addEventListener("click", resetForm);
searchInput.addEventListener("input", () => { currentPage = 1; renderStudents(); });
courseFilter.addEventListener("change", () => { currentPage = 1; renderStudents(); });
sortOrder.addEventListener("change", () => { currentPage = 1; renderStudents(); });
document.querySelector("#page-size").addEventListener("change", event => {
  pageSize = Number(event.target.value);
  currentPage = 1;
  renderStudents();
});
document.querySelector("#previous-page").addEventListener("click", () => {
  currentPage = Math.max(1, currentPage - 1);
  renderStudents();
});
document.querySelector("#next-page").addEventListener("click", () => {
  currentPage += 1;
  renderStudents();
});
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
  const csv = [columns, ...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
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


// Import CSV files created by the export action or matching its four-column format.
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false, closedQuote = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
        closedQuote = true;
      } else {
        field += char;
      }
      continue;
    }
    if (closedQuote && char !== "," && char !== "\r" && char !== "\n" && char !== " " && char !== "\t") {
      throw new Error("The CSV contains unexpected text after a quoted field.");
    }
    if (char === '"' && field.length === 0) {
      quoted = true;
    } else if (char === "," ) {
      row.push(field);
      field = "";
      closedQuote = false;
    } else if (char === "\r" || char === "\n") {
      row.push(field);
      field = "";
      if (row.some(value => value.trim())) rows.push(row);
      row = [];
      closedQuote = false;
      if (char === "\r" && text[i + 1] === "\n") i += 1;
    } else if (!closedQuote) {
      field += char;
    }
  }
  if (quoted) throw new Error("The CSV contains an unfinished quoted field.");
  row.push(field);
  if (row.some(value => value.trim())) rows.push(row);
  return rows;
}

const importButton = document.querySelector("#import-csv-button");
const importInput = document.querySelector("#import-csv");
importButton.addEventListener("click", () => importInput.click());
importInput.addEventListener("change", async () => {
  const file = importInput.files[0];
  if (!file) return;
  try {
    const rows = parseCsv((await file.text()).replace(/^\uFEFF/, ""));
    if (rows.length < 2) throw new Error("The CSV has no student rows.");
    const headers = rows[0].map(value => value.trim().toLowerCase());
    const indexes = ["name", "email", "course", "academic year"].map(header => headers.indexOf(header));
    if (indexes.some(index => index < 0)) {
      throw new Error("Required columns: Name, Email, Course, Academic Year.");
    }
    let added = 0, skipped = 0;
    rows.slice(1).forEach(row => {
      const values = indexes.map(index => (row[index] || "").trim());
      if (values.some(value => !value)) { skipped += 1; return; }
      const [name, rawEmail, course, year] = values;
      const email = rawEmail.toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          students.some(student => student.email.toLowerCase() === email.toLowerCase())) {
        skipped += 1; return;
      }
      students.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + added),
        name, email, course, year
      });
      added += 1;
    });
    if (!saveStudents()) {
      students.splice(students.length - added, added);
      return;
    }
    currentPage = 1;
    renderStudents();
    message.textContent = `Imported ${added} record(s); skipped ${skipped} invalid or duplicate row(s).`;
  } catch (error) {
    message.textContent = error.message || "Unable to import this CSV file.";
  } finally {
    importInput.value = "";
  }
});


document.querySelector("#print-directory").addEventListener("click", () => window.print());
