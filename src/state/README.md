# Database state

[DatabasesContext.tsx](DatabasesContext.tsx) connects React to the Redux store. Components under `DatabasesProvider` can access the shared collection and dispatch actions through [useDatabases()](useDatabases.ts). The [store](databasesStore.ts) loads its initial snapshot from `localStorage` under `fake-db:v1` and saves the collection after each state change.

The snapshot stores each table's name, ordered columns, and optional primary-key column ID. The [snapshot reader](databaseSnapshot.ts) still accepts older table entries with just an ID and name. Other tabs refresh their collection when the saved snapshot changes.

## Reducer actions

[databasesReducer.ts](databasesReducer.ts) returns a new array for each action.

| Action | Effect |
| --- | --- |
| `create` | Appends a database with a generated ID, the supplied name, the current timestamp, and an empty table array. Skips names that already exist after ignoring case and surrounding whitespace. |
| `rename` | Updates the name on entries with the supplied ID. |
| `delete` | Removes entries with the supplied ID. |
| `sort` | Reorders the collection using the supplied sort key. |
| `saveTable` | Adds or replaces a table by ID in the specified database. |
| `deleteTable` | Removes a table by ID from the specified database. |
| `restoreSnapshot` | Replaces the in-memory collection with a loaded snapshot without writing it back when applied by storage synchronization. |

The reducer uses names as supplied. The creation form handles trimming and empty-name checks. Sorting applies once per dispatch, and a later create appends to the current order. The reducer currently generates the ID and timestamp itself, so replaying a create action can produce different values.

## Theme preference

[themeStorage.ts](themeStorage.ts) stores the light or dark mode under `fake-db:theme-mode`. The theme provider restores it on every route. Clearing saved data removes the database snapshot under `fake-db:v1` and preserves the theme preference.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
