# Features

[Databases](databases/README.md) owns the home screen's database workflow. Its components use shared UI from [components](../components/README.md) and read or dispatch collection updates through [state](../state/README.md).

[Tables](tables/components/CreateTableDialog.tsx) owns the table structure dialog. It displays a single row of column slots for the selected count, from 1 through 5. Each slot has a SQL type dropdown that defaults to `VARCHAR`. The form keeps type selections when the column count changes. The Add button is disabled while the form is under development.

Drag a column by its top grip. The card follows the pointer horizontally and neighboring cards slide into their new slots as the row reorders. The slide animation respects the browser's reduced-motion preference. With the grip focused, the left and right arrow keys also move the column. Each column keeps its number and selected type when moved. Reducing the column count keeps the first columns in the current order.

Give workflows with distinct purposes their own feature modules or directories. Within each feature, follow the [source organization guidance](../README.md#code-organization) for separating UI, hooks, and logic.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
