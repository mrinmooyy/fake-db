import { Box, DragIndicatorIcon, IconButton, MenuItem, TextField } from 'atoms'
import type { PointerEvent } from 'react'
import { columnTypes, type ColumnType } from '../columnTypes'

interface Props {
    id: number
    index: number
    label: string
    type: ColumnType
    onLabelChange: (id: number, label: string) => void
    onTypeChange: (id: number, value: string) => void
    onMove: (id: number, to: number) => void
    onDragStart: (event: PointerEvent<HTMLButtonElement>, id: number) => void
    dragPosition: { left: number; top: number; width: number; height: number } | null
}

export default function TableColumn({
    id, index, label, type, onLabelChange, onTypeChange, onMove, onDragStart, dragPosition,
}: Props) {
    return (
        <Box component="li" data-column-id={id} sx={{ minHeight: dragPosition?.height }}>
            <Box
                style={dragPosition ? { left: dragPosition.left, top: dragPosition.top, width: dragPosition.width } : undefined}
                sx={{
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 1,
                    p: { xs: 0.5, sm: 1, md: 2 },
                    pt: 0.5,
                    ...(dragPosition && {
                        position: 'fixed',
                        zIndex: 2,
                        bgcolor: 'background.paper',
                        boxShadow: 6,
                        pointerEvents: 'none',
                    }),
                }}
            >
                <IconButton
                    size="small"
                    aria-label={`Reorder column ${id}. Use the left and right arrow keys.`}
                    onPointerDown={(event) => onDragStart(event, id)}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                            event.preventDefault()
                            const handle = event.currentTarget
                            onMove(id, index + (event.key === 'ArrowLeft' ? -1 : 1))
                            requestAnimationFrame(() => handle.focus())
                        }
                    }}
                    sx={{ display: 'flex', mx: 'auto', mb: 1, cursor: 'grab', touchAction: 'none' }}
                >
                    <DragIndicatorIcon fontSize="small" sx={{ transform: 'rotate(90deg)' }} />
                </IconButton>
                <TextField
                    id={`table-column-label-${id}`}
                    autoComplete="off"
                    label="Column label"
                    fullWidth
                    size="small"
                    value={label}
                    onChange={(event) => onLabelChange(id, event.target.value)}
                    sx={{ mb: 2 }}
                />
                <TextField
                    id={`table-column-type-${id}`}
                    label={`Column ${id} type`}
                    select
                    fullWidth
                    size="small"
                    value={type}
                    onChange={(event) => onTypeChange(id, event.target.value)}
                >
                    {columnTypes.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                    ))}
                </TextField>
            </Box>
        </Box>
    )
}
