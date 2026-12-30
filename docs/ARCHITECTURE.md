# Application architecture

The application is a static browser app with three layers:

- `index.html` defines the form, dashboard, directory table and controls.
- `style.css` provides responsive layout and visual states.
- `app.js` owns the in-memory student list, validation, rendering, CSV handling and localStorage persistence.

The browser's localStorage is the only persistence layer. There is no API or server-side database. UI rendering uses escaped text for student-provided values before inserting markup.
