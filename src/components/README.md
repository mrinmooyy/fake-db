# Shared components

The app exposes three component import aliases. Their entry points live in the corresponding directory's `index.ts`. Alias definitions live in [vite.config.ts](../../vite.config.ts) and [tsconfig.app.json](../../tsconfig.app.json).

- [Atoms](atoms/README.md) export Material UI primitives and the custom Spinner.
- [Molecules](molecules/README.md) compose controls and item presentation from atoms.
- [Organisms](organisms/README.md) provide larger UI compositions such as the navigation bar and creation dialog.

The [database feature](../features/databases/README.md) supplies domain data to these components and handles database actions.

Follow the existing atomic design pattern for all new UI work. Put UI primitives and Material UI re-exports in `atoms`, small reusable compositions in `molecules`, and larger shared UI sections in `organisms`. Keep feature-specific workflows in their feature folders.

Import shared UI components and icons through the `atoms`, `molecules`, or `organisms` alias for their layer. Add missing exports to that layer's `index.ts`. Route Material UI components and icons through `atoms/index.ts` and use the `atoms` alias in consuming code.

Check shared and feature components before adding a new one. Reuse or compose existing components wherever they fit naturally. Add a focused component when reuse would complicate the shared API or make the calling code harder to read.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
