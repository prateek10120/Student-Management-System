# Student management test scenarios

| Area | Scenario | Expected result |
|---|---|---|
| Create | Submit a complete record | Record appears and totals update |
| Validation | Submit empty fields | Browser or app blocks the save |
| Duplicate | Reuse an existing email with different casing | Duplicate is rejected |
| Update | Edit a record | Existing row is updated |
| Delete | Cancel delete confirmation | Record remains |
| Search | Search for a partial email | Matching rows remain visible |
| Pagination | Change page size | Summary and visible rows update |
| CSV | Import duplicate rows | Duplicates are skipped |
| Persistence | Refresh the page | Saved records remain in the same browser |
