import { useId, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, MenuItem } from 'atoms'

export interface DropdownOption<Key extends string> {
    key: Key
    label: string
    content?: ReactNode
    checked?: boolean
}

interface TriggerProps {
    'aria-haspopup': 'menu'
    'aria-controls': string | undefined
    'aria-expanded': boolean | undefined
    onClick: (event: MouseEvent<HTMLElement>) => void
}

interface Props<Key extends string> {
    options: readonly DropdownOption<Key>[]
    onSelect: (key: Key) => void
    renderTrigger: (props: TriggerProps) => ReactNode
}

export default function DropdownMenu<Key extends string>({
    options,
    onSelect,
    renderTrigger,
}: Props<Key>) {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null)
    const menuId = useId()
    const open = Boolean(anchor)

    function close() {
        setAnchor(null)
    }

    function select(option: DropdownOption<Key>) {
        if (option.checked === undefined) close()
        onSelect(option.key)
    }

    return (
        <>
            {renderTrigger({
                'aria-haspopup': 'menu',
                'aria-controls': open ? menuId : undefined,
                'aria-expanded': open ? true : undefined,
                onClick: (event) => setAnchor(event.currentTarget),
            })}
            <Menu
                id={menuId}
                anchorEl={anchor}
                open={open}
                onClose={close}
            >
                {options.map((option) => (
                    <MenuItem
                        key={option.key}
                        role={option.checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
                        aria-label={option.label}
                        aria-checked={option.checked}
                        onClick={() => select(option)}
                    >
                        {option.content ?? option.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    )
}
