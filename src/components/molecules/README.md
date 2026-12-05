# Molecules

## SortMenu

[SortMenu.tsx](SortMenu.tsx) accepts a readonly list of options with string keys and display labels. The generic key type flows through to `onSelect`, allowing the caller to use a specific union such as the database feature's `SortKey`. Each instance owns its menu anchor and generates an ID for the trigger's accessibility attributes. Selecting an option calls the parent and closes the menu. The caller owns the sort operation and its result.

## ViewModeToggle

[ViewModeToggle.tsx](ViewModeToggle.tsx) is controlled by a `tile` or `list` value. It ignores the null value emitted when the active button is pressed again, so a mode stays selected.

## ItemCard

[ItemCard.tsx](ItemCard.tsx) accepts an icon, title, description, and view mode. Tile mode centers a vertical layout with a larger icon. List mode uses a horizontal layout with a smaller icon. The database feature supplies the text and icon. The current props expose no activation callback or link, even though the card renders a Material UI `CardActionArea`.
