# Student record validation

A record requires a non-empty name, email, course and academic year. The browser's email input performs basic format validation; the script also checks for duplicate email addresses without case sensitivity. Email values are normalized to lowercase before saving.

Imported CSV rows must provide the required headers and non-empty values. Invalid email addresses and duplicates are skipped. This is client-side validation for an educational demo, not a substitute for server-side validation in a production application.
