# Database components

## DatabaseList

[DatabaseList.tsx](DatabaseList.tsx) reads the collection and dispatch function from context. It starts in tile mode, which uses a responsive grid with 160px minimum columns. List mode stacks cards vertically. It renders cards in the provider's current order, dispatches sort actions from the toolbar, and opens the creation dialog from the floating “New database” button.

## DatabaseToolbar

[DatabaseToolbar.tsx](DatabaseToolbar.tsx) composes the shared view toggle and sort menu. The toolbar owns the mapping from visible labels to `SortKey` values. The current date labels are reversed relative to the [comparator](../../../lib/sortDatabases.ts). “Newest first” sends `created-asc` and yields oldest first. “Oldest first” sends `created-desc` and yields newest first.

## CreateDatabaseDialog and DatabaseCard

[CreateDatabaseDialog.tsx](CreateDatabaseDialog.tsx) connects the shared dialog and name field to [the creation hook](../hooks/README.md). It shows a warning toast when the submitted name already exists. [DatabaseCard.tsx](DatabaseCard.tsx) supplies the folder icon, database name, and table count to the shared item card.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
