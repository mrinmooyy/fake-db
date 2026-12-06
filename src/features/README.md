# Features

[Databases](databases/README.md) owns the home screen's database workflow. Its components use shared UI from [components](../components/README.md) and read or dispatch collection updates through [state](../state/README.md).

The database name, table name, and column label inputs request that browsers turn off autocomplete.

[Tables](tables/components/DatabaseTables.tsx) owns table creation, editing, deletion, and display on a database page. **Add** and **Save** require a table name and a label for each visible column. The table row shows its column labels in order, with a type tooltip on hover or focus. The row menu opens the prefilled Edit Table dialog or a delete confirmation.

The form and saved table rows use the same column width, calculated from the space for five columns in the dialog. The width stays the same when fewer columns are shown. Saved rows scroll horizontally when needed. Each form slot has a SQL type dropdown that defaults to `VARCHAR`. The form keeps type selections when the column count changes.

Each column has an editable label that defaults to its unique number. Drag a column by its top grip. The card follows the pointer horizontally and neighboring cards slide into their new slots as the row reorders. The slide animation respects the browser's reduced-motion preference. With the grip focused, the left and right arrow keys also move the column. The number, label, and selected type move with the column. Reducing the column count keeps the first columns in the current order.

Give workflows with distinct purposes their own feature modules or directories. Within each feature, follow the [source organization guidance](../README.md#code-organization) for separating UI, hooks, and logic.

The dialog spans the viewport with side margins, and its height follows its content. Column labels accept up to 20 characters. The form removes whitespace from typed and pasted labels. The Primary key dropdown sits beside Number of columns and lists the visible columns in their current order. The selection follows the column when it is renamed or reordered and clears if the column count hides it.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
