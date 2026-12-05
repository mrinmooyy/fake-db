# Shared components

The app exposes three component import aliases. Their entry points live in the corresponding directory's `index.ts`. Alias definitions live in [vite.config.ts](../../vite.config.ts) and [tsconfig.app.json](../../tsconfig.app.json).

- [Atoms](atoms/README.md) export Material UI primitives and the custom Spinner.
- [Molecules](molecules/README.md) compose controls and item presentation from atoms.
- [Organisms](organisms/README.md) provide larger UI compositions such as the navigation bar and creation dialog.

The [database feature](../features/databases/README.md) supplies domain data to these components and handles database actions.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
