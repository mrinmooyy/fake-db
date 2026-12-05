# Database form hooks

[useCreateDatabaseForm.ts](useCreateDatabaseForm.ts) exposes the controlled name draft, its setter, and a submit callback. Submit trims whitespace and returns early for an empty result. If a name already exists, ignoring case and surrounding whitespace, it calls `onDuplicate` and keeps the draft. On a valid name it dispatches `create`, clears the draft, and invokes `onClose`.

Closing the dialog bypasses the submit callback. Because the list keeps the dialog component mounted, a draft left by cancellation is still available when the dialog reopens.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
