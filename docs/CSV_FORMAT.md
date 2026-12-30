# CSV import and export format

Required column names (case-insensitive):

| Column | Example |
|---|---|
| Name | Aditi Sharma |
| Email | aditi@example.com |
| Course | CSE-AIML |
| Academic Year | 2nd Year |

Fields containing commas or quotation marks should use standard CSV quoting (a quote inside a quoted field is doubled). UTF-8 files with or without a BOM are supported. Blank, incomplete, invalid-email and duplicate-email rows are skipped.

Import adds valid records to the current browser directory; it does not replace existing records.
