import { Box } from 'atoms'
import {
    ViewModeToggle,
    SortMenu,
    type ViewMode,
    type SortOption,
} from 'molecules'
import type { SortKey } from '../../../lib/sortDatabases'

interface Props {
    view: ViewMode
    onViewChange: (view: ViewMode) => void
    onSort: (key: SortKey) => void
}

const sortOptions: readonly SortOption<SortKey>[] = [
    {key: 'name-asc', label: 'Name A -> Z'},
    {key: 'name-desc', label: 'Name Z -> A'},
    {key: 'created-asc', label: 'Newest first'},
    {key: 'created-desc', label: 'Oldest first'},
]

export default function DatabaseToolbar({
    view,
    onViewChange,
    onSort,
}: Props) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2}}>
            <ViewModeToggle value={view} onChange={onViewChange}/>
            <Box sx={{ flexGrow: 1}}/>
            <SortMenu<SortKey> options={sortOptions} onSelect={onSort} />
        </Box>
    )
}