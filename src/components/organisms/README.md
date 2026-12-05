# Organisms

## CreateDialog

[CreateDialog.tsx](CreateDialog.tsx) is the shared creation form shell. The caller controls visibility and supplies the title, fields, and handlers. Form submission prevents browser navigation and invokes `onSubmit`. Cancel and Material UI dismissal invoke `onClose`. The optional `submitDisabled` prop controls the submit button, while field validation belongs to the caller. The default button label is “Create”.

## Navbar

[Navbar.tsx](Navbar.tsx) renders the application title and a More options dropdown with a sun-and-moon theme switch and a clear-data action. The confirmation clears the saved database list and preserves the selected theme.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
