# Databases feature

The home route renders the database list, with controls for creating entries, changing their layout, and sorting the collection. [Feature components](components/README.md) connect the UI to [shared database state](../../state/README.md). The [creation form hook](hooks/README.md) owns the input draft and submits valid names.

View mode and dialog visibility are local to the database list. The collection and its order live in the provider. Rename and delete actions exist in the reducer and currently have no controls on this screen.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
