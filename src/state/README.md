# Database state

[DatabasesContext.tsx](DatabasesContext.tsx) exposes the shared collection and its dispatch function through `useDatabases()`. Consumers must render under `DatabasesProvider`. The provider initializes an empty array and keeps it in memory for its lifetime. Reloading the app resets the collection.

## Reducer actions

[databasesReducer.ts](databasesReducer.ts) returns a new array for each action.

| Action | Effect |
| --- | --- |
| `create` | Appends a database with a generated ID, the supplied name, the current timestamp, and an empty table array. |
| `rename` | Updates the name on entries with the supplied ID. |
| `delete` | Removes entries with the supplied ID. |
| `sort` | Reorders the collection using the supplied sort key. |

The reducer uses names as supplied. The creation form handles trimming and empty-name checks. Sorting applies once per dispatch, and a later create appends to the current order. The reducer currently generates the ID and timestamp itself, so replaying a create action can produce different values.
