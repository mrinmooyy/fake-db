import {
    ToggleButtonGroup,
    ToggleButton,
    GridViewIcon,
    ViewListIcon,
} from 'atoms'

export type ViewMode = 'tile' | 'list'

interface Props {
    value: ViewMode
    onChange: (view: ViewMode) => void
}

export default function ViewModeToggle({ value, onChange }: Props) {
    return (
        <ToggleButtonGroup
            size="small"
            exclusive
            value={value}
            aria-label="View mode"
            onChange={(_, next: ViewMode | null) => {
                if (next !== null) onChange(next)
            }}
        >
            <ToggleButton value="tile" aria-label="Tile view">
                <GridViewIcon fontSize="small" />
            </ToggleButton>
            <ToggleButton value="list" aria-label="List view">
                <ViewListIcon fontSize="small" />
            </ToggleButton>
        </ToggleButtonGroup>
    )
}