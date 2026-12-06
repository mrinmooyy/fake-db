# Molecules

## CreateFab

[CreateFab.tsx](CreateFab.tsx) provides the fixed-position add button used on the home and database pages. Each page supplies its accessible label and dialog-opening callback.

## SortMenu

[SortMenu.tsx](SortMenu.tsx) supplies the Sort button to [DropdownMenu.tsx](DropdownMenu.tsx). The shared dropdown accepts options with string keys and labels, supplies the trigger's accessibility attributes, and passes the selected key to the caller.

Options can supply custom content and a checked state. Checkable options stay open when selected and expose their state to assistive technology.

## ConfirmDialog

[ConfirmDialog.tsx](ConfirmDialog.tsx) accepts a title, message, confirmation label, and callbacks. Cancel receives initial focus.

## ViewModeToggle

[ViewModeToggle.tsx](ViewModeToggle.tsx) is controlled by a `tile` or `list` value. It ignores the null value emitted when the active button is pressed again, so a mode stays selected.

## Toast

[Toast.tsx](Toast.tsx) shows a dismissible message with a severity and automatically closes after five seconds.

## ItemCard

[ItemCard.tsx](ItemCard.tsx) accepts an icon, title, description, and view mode. Tile mode centers a vertical layout with a larger icon. List mode uses a horizontal layout with a smaller icon. The database feature supplies the text and icon. The current props expose no activation callback or link, even though the card renders a Material UI `CardActionArea`.

## Keeping this README current

When you change code, configuration, or behavior covered by this README, update this README in the same change. Update any other project READMEs the change affects.
