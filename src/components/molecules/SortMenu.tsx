import { useId, useState } from 'react'
import { Button, Menu, MenuItem, SortIcon } from 'atoms'

export interface SortOption<Key extends string> {
    key: Key
    label: string
}

interface Props<Key extends string> {
    options: readonly SortOption<Key>[]
    onSelect: (key: Key) => void
}

export default function SortMenu<Key extends string>({
    options,
    onSelect,
}: Props<Key>) {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null)
    const menuId = useId()
    const open = Boolean(anchor)

    function close() {
        setAnchor(null)
    }

    function select(key: Key) {
        onSelect(key)
        close()
    }

    return (
        <>
            <Button
                size="small"
                startIcon={<SortIcon />}
                aria-haspopup="menu"
                aria-controls={open ? menuId : undefined}
                aria-expanded={open ? true : undefined}
                onClick={(event) => setAnchor(event.currentTarget)}
            >
                Sort
            </Button>
            <Menu
                id={menuId}
                anchorEl={anchor}
                open={open}
                onClose={close}
            >
                {options.map((option) => (
                    <MenuItem
                        key={option.key}
                        onClick={() => select(option.key)}
                    >
                        {option.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    )
}