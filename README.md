# Student Management System

A responsive student-record management application built with HTML, CSS and vanilla JavaScript.

## Features

- Add student records with name, email, course and academic year
- Edit existing student records
- Delete records after a confirmation prompt
- Search by name, email, course or year
- Filter the directory by course
- Sort records by name, course or academic year
- Dashboard statistics for total students, courses and academic years
- Browser-based persistence using localStorage
- Export the directory to CSV and import compatible CSV files
- CSV import validates required columns, email format and duplicate addresses
- Duplicate email validation
- Responsive layout for mobile and desktop screens
- Pagination with adjustable page size
- Clear-search and reset-filters actions
- Print-friendly directory view

## Run locally

Open `index.html` in a modern browser. Records are saved in that browser's localStorage.

## Code checks

Install Node.js 20 or later and run `npm run check` to verify JavaScript syntax. GitHub Actions runs this check on pushes and pull requests.



1. Clone or download this repository.
2. Open `index.html` in a modern web browser.
3. Add a sample student to test the application.

No package installation, server or build step is required.

## Project structure

```
Student-Management-System/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Technology stack

- HTML5 for application structure
- CSS3 for responsive styling
- JavaScript for CRUD operations, search, filtering and browser storage

## Data and limitations

This is a frontend educational demonstration. Records are stored only in the browser's localStorage. There is no backend database, authentication, backup or multi-user access. Do not enter real or sensitive student information.

## Manual verification checklist
- [ ] Add a student and confirm the dashboard counts update
- [ ] Edit a record and verify the updated values persist after refresh
- [ ] Reject a duplicate email address
- [ ] Search by name and filter by course
- [ ] Export CSV and re-import it without creating duplicates
- [ ] Try a CSV with quoted commas and Windows-style line endings

## Future improvements

- Connect a backend API and database
- Add secure login and role-based access
- Add CSV import and export
- Add automated tests
- Add pagination for larger student lists
