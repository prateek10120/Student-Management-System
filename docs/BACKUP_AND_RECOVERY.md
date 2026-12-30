# Backup and Recovery

## Storage model

The application stores student records in the browser's local storage. This is convenient for a demonstration but is not a centralized or guaranteed backup system. Records are tied to the browser profile and may be lost when site data is cleared, the profile is reset, or storage is unavailable.

## Create a backup

1. Open the application in the browser profile that contains the records.
2. Use the CSV export feature to download the current student list.
3. Store the exported file in a secure location with access limited to people who need the data.
4. Use a clear filename that includes the export date, without putting sensitive student details in the filename.
5. Keep more than one protected copy if the records are important.

## Restore

1. Open the application in the intended browser profile.
2. Review the CSV headers and ensure the file follows the documented import format.
3. Import the file and read the validation summary carefully.
4. Check the student count and a sample of records after import.

## Privacy and safety

Student records may contain personal information. Do not upload exports to public repositories, public file-sharing links, or unapproved services. CSV export is a convenience feature, not encryption. For institutional use, replace browser-only storage with an authenticated backend, access controls, audit logging, and managed backups.