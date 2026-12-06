# Source overview

[main.tsx](main.tsx) mounts React in strict mode, loads the global styles, and wraps all routes in the Redux and theme providers. The theme provider restores the browser's saved mode on each page. The root route renders [App.tsx](App.tsx), which composes the navigation bar and database list. The [pages guide](pages/README.md) describes the prototype route.

| Area | Responsibility |
| --- | --- |
| [Features](features/README.md) | Application workflows and their UI |
| [State](state/README.md) | Shared database collection and its update operations |
| [Components](components/README.md) | UI primitives and reusable compositions |
| [Library](lib/README.md) | Sorting and ID generation |

## Code organization

Give each file a clear responsibility. Keep rendering and layout in components, React state and effects in hooks, and business rules and data transformations in plain TypeScript modules. Group code by feature and use separate files or directories when responsibilities differ.

Keep files small and focused enough for a developer new to the project to understand. When a file grows difficult to follow, split it at clear responsibility boundaries. Use descriptive names and keep closely related code together so readers can follow the behavior without jumping through unnecessary layers.

## Domain model

[types.ts](types.ts) defines a `Database` with a string ID, a name, a creation timestamp in epoch milliseconds, and an array of tables. A `Table` has a string ID, a name, ordered columns with IDs, labels and SQL types, and an optional primary-key column ID. Database creation initializes the table array to empty. The list uses database IDs as React keys and reads table counts directly from that array.

[data/DatabaseList.tsx](data/DatabaseList.tsx) exports two name-only sample entries. The running app starts with an empty collection from the state provider.

## Global styles

[index.css](index.css) sets box sizing and sizes the application root to the dynamic viewport height. [variables.css](variables.css) defines the shared color properties used by the Spinner and prototype page.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
