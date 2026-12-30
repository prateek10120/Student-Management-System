# Student Management System

A responsive student-record management application built with HTML, CSS and vanilla JavaScript.

## Features

- Add student records with name, email, course and academic year
- Edit existing student records
- Delete records after a confirmation prompt
- Search by name, email, course or year
- Filter the directory by course
- Dashboard statistics for total students, courses and academic years
- Browser-based persistence using localStorage\n- Export the directory to CSV and import compatible CSV files\n- CSV import validates required columns, email format and duplicate addresses
- Duplicate email validation
- Responsive layout for mobile and desktop screens

## Run locally\n\nOpen `index.html` in a modern browser. Records are saved in that browser's localStorage.\n\n## Code checks\n\nInstall Node.js 20 or later and run `npm run check` to verify JavaScript syntax. GitHub Actions runs this check on pushes and pull requests.\n\n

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

## Future improvements

- Connect a backend API and database
- Add secure login and role-based access
- Add CSV import and export
- Add automated tests
- Add pagination for larger student lists
