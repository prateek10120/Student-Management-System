# Security and privacy considerations

This project stores records in localStorage, which is accessible to scripts running on the same origin and can be removed by clearing browser data. It does not provide authentication, authorization, encryption at rest, audit logs, backups or server-side validation.

Student-provided values are escaped before being inserted into generated table markup. Do not deploy this demo with real student records or treat browser storage as a secure database.
