import { Box, MenuItem, TextField } from 'atoms'
import TableColumn from './TableColumn'
import { useTableStructureForm } from '../hooks/useTableStructureForm'
import { useColumnDrag } from '../hooks/useColumnDrag'
import { useColumnReorderAnimation } from '../hooks/useColumnReorderAnimation'

export default function TableStructureForm() {
    const {
        tableName, setTableName, columnCount, columnCounts, columns,
        setColumnCount, setColumnType, setColumnLabel, moveColumn,
        primaryKeyId, setPrimaryKeyId,
    } = useTableStructureForm()
    const { rowRef, draggedCard, startDrag, updateDrag, endDrag } = useColumnDrag(moveColumn)
    useColumnReorderAnimation(rowRef, draggedCard?.id)

    return (
        <>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <TextField
                    id="table-name"
                    label="Table name"
                    size="small"
                    value={tableName}
                    onChange={(event) => setTableName(event.target.value)}
                    sx={{ flex: '1 1 240px', maxWidth: 360 }}
                />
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
                <TextField
                    id="table-primary-key"
                    label="Primary key"
                    select
                    size="small"
                    value={primaryKeyId}
                    onChange={(event) => setPrimaryKeyId(Number(event.target.value))}
                    sx={{ minWidth: 180 }}
                >
                    {columns.map((column) => (
                        <MenuItem key={column.id} value={column.id}>
                            {column.label.trim() || `Column ${column.id}`}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>
            <Box sx={{ mt: 3 }}>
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
                        gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
                        gap: { xs: 0.5, sm: 1 },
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
                            label={column.label}
                            type={column.type}
                            onLabelChange={setColumnLabel}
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
