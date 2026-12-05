import { Button, SortIcon } from 'atoms'
import DropdownMenu, { type DropdownOption } from './DropdownMenu'

export type SortOption<Key extends string> = DropdownOption<Key>

interface Props<Key extends string> {
    options: readonly SortOption<Key>[]
    onSelect: (key: Key) => void
}

export default function SortMenu<Key extends string>({ options, onSelect }: Props<Key>) {
    return (
        <DropdownMenu
            options={options}
            onSelect={onSelect}
            renderTrigger={(props) => (
                <Button {...props} size="small" startIcon={<SortIcon />}>
                    Sort
                </Button>
            )}
        />
    )
}
