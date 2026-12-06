import { Box, MenuItem, TextField } from 'atoms'
import { columnTypes } from '../columnTypes'
import { useTableStructureForm } from '../hooks/useTableStructureForm'

export default function TableStructureForm() {
    const { columnCount, columnCounts, columns, setColumnCount, setColumnType } = useTableStructureForm()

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
                    aria-label="Table columns"
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: `repeat(${columnCount}, minmax(160px, 1fr))`,
                        width: 'max-content',
                        minWidth: '100%',
                        gap: 1,
                        listStyle: 'none',
                        m: 0,
                        p: 0,
                    }}
                >
                    {columns.map((type, index) => (
                        <Box
                            component="li"
                            key={index}
                            sx={{ border: 1, borderColor: 'divider', borderRadius: 1, p: 2 }}
                        >
                            <TextField
                                id={`table-column-type-${index + 1}`}
                                label={`Column ${index + 1} type`}
                                select
                                fullWidth
                                size="small"
                                value={type}
                                onChange={(event) => setColumnType(index, event.target.value)}
                            >
                                {columnTypes.map((option) => (
                                    <MenuItem key={option} value={option}>{option}</MenuItem>
                                ))}
                            </TextField>
                        </Box>
                    ))}
                </Box>
            </Box>
        </>
    )
}
