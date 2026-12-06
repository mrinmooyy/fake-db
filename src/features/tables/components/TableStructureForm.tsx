import { Box, MenuItem, TextField, Typography } from 'atoms'
import { useTableStructureForm } from '../hooks/useTableStructureForm'

export default function TableStructureForm() {
    const { columnCount, columnCounts, columns, setColumnCount } = useTableStructureForm()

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
                        gridTemplateColumns: `repeat(${columnCount}, minmax(112px, 1fr))`,
                        width: 'max-content',
                        minWidth: '100%',
                        gap: 1,
                        listStyle: 'none',
                        m: 0,
                        p: 0,
                    }}
                >
                    {columns.map((column) => (
                        <Box
                            component="li"
                            key={column}
                            sx={{ border: 1, borderColor: 'divider', borderRadius: 1, p: 2 }}
                        >
                            <Typography variant="body2">Column {column}</Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </>
    )
}
