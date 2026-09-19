import {
    ToggleButtonGroup,
    Box,
    ToggleButton,
    Button,
    Menu,
    MenuItem,
} from "@mui/material"
import GridViewIcon from '@mui/icons-material/GridView'
import ViewListIcon from '@mui/icons-material/ViewList'
import SortIcon from '@mui/icons-material/Sort'
import type { SortKey } from '../lib/sortDatabases'
import { useState } from 'react'

export type ViewMode = 'tile' | 'list'

interface Props {
    view: ViewMode
    onViewChange: (view: ViewMode) => void
    onSort: (key: SortKey) => void
}

export default function DatabaseToolbar({ view, onViewChange, onSort }: Props) {
    const [anchor, setAnchor] = useState<null | HTMLElement>(null)

    const options: { key: SortKey; label: string }[] = [
        { key: 'name-asc', label: 'Name A -> Z' },
        { key: 'name-desc', label: 'Name Z -> A' },
        { key: 'created-desc', label: 'Newest first' },
        { key: 'created-asc', label: 'Oldest first' },

    ]

    function pick(key: SortKey) {
        onSort(key)
        setAnchor(null)
    }

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 2
            }}
        >
            <ToggleButtonGroup
                size="small"
                exclusive
                value={view}
                onChange={(_, next) => next && onViewChange(next)}
            >
                <ToggleButton
                    value='tile'
                    aria-label='Tile view'
                >
                    <GridViewIcon
                        fontSize='small'
                    />
                </ToggleButton>
                <ToggleButton
                    value='list'
                    aria-label='List view'
                >
                    <ViewListIcon
                        fontSize='small'
                    />
                </ToggleButton>
            </ToggleButtonGroup>
            <Box
                sx={{
                    flexGrow: 1,
                }}
            />
            <Button
                size='small'
                startIcon={<SortIcon />}
                onClick={(e) => setAnchor(e.currentTarget)}
            >
                Sort
            </Button>
            <Menu
                anchorEl={anchor}
                open={Boolean(anchor)}
                onClose={() => setAnchor(null)}
            >
                {options.map((o) => (
                    <MenuItem
                        key={o.key}
                        onClick={() => pick(o.key)}
                    >
                        {o.label}
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    )
}