import { Box, MenuItem, TextField } from 'atoms'
import TableColumn from './TableColumn'
import { useTableStructureForm } from '../hooks/useTableStructureForm'
import { useColumnDrag } from '../hooks/useColumnDrag'
import { useColumnReorderAnimation } from '../hooks/useColumnReorderAnimation'

export default function TableStructureForm() {
    const { columnCount, columnCounts, columns, setColumnCount, setColumnType, moveColumn } = useTableStructureForm()
    const { rowRef, draggedCard, startDrag, updateDrag, endDrag } = useColumnDrag(moveColumn)
    useColumnReorderAnimation(rowRef, draggedCard?.id)

    return (
        <>
            <TextField
                id="table-column-count"
                label="Number of columns"
                select
                size="small"
                value={columnCount}
                onChange={(event) => setColumnCount(Number(event.target.value))}
                sx={{ minWidth: 180 }}
            >
                {columnCounts.map((count) => (
                    <MenuItem key={count} value={count}>{count}</MenuItem>
                ))}
            </TextField>
            <Box sx={{ mt: 3, overflowX: 'auto' }}>
                <Box
                    component="ul"
                    ref={rowRef}
                    aria-label="Table columns"
                    onPointerMove={updateDrag}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onLostPointerCapture={endDrag}
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: `repeat(${columnCount}, minmax(160px, 1fr))`,
                        width: 'max-content',
                        minWidth: '100%',
                        gap: 1,
                        listStyle: 'none',
                        m: 0,
                        p: 0,
                        cursor: draggedCard ? 'grabbing' : undefined,
                        userSelect: draggedCard ? 'none' : undefined,
                    }}
                >
                    {columns.map((column, index) => (
                        <TableColumn
                            key={column.id}
                            id={column.id}
                            index={index}
                            type={column.type}
                            onTypeChange={setColumnType}
                            onMove={moveColumn}
                            onDragStart={startDrag}
                            dragPosition={draggedCard?.id === column.id ? draggedCard : null}
                        />
                    ))}
                </Box>
            </Box>
        </>
    )
}
