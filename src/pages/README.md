# Pages

[main.tsx](../main.tsx) registers routes directly. The home route renders [App.tsx](../App.tsx), and the [testing page](testing/README.md) renders at `/prototype`.

Database cards open `/:dbName` in a new tab. [DatabasePage.tsx](DatabasePage.tsx) renders the shared navbar and a New table floating action button that opens the table structure dialog.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
