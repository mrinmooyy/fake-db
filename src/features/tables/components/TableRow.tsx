import { Box, IconButton, MoreVertIcon, Tooltip, Typography } from 'atoms'
import { DropdownMenu } from 'molecules'
import type { Table } from '../../../types'
import { tableColumnRow } from '../tableColumnLayout'

const actions = [
    { key: 'edit', label: 'Edit' },
    { key: 'delete', label: 'Delete' },
] as const

interface Props {
    table: Table
    onAction: (action: typeof actions[number]['key']) => void
}

export default function TableRow({ table, onAction }: Props) {
    return (
        <Box component="li" sx={{ display: 'flex', alignItems: 'center', gap: 2, border: 1, borderColor: 'divider', borderRadius: 1, p: 1.5 }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography component="h2" variant="subtitle1" sx={{ overflowWrap: 'anywhere' }}>
                    {table.name}
                </Typography>
                <Box component="ul" aria-label="Columns" sx={{ ...tableColumnRow, overflowX: 'auto' }}>
                    {table.columns.map((column) => (
                        <Tooltip key={column.id} title={column.type} describeChild>
                            <Box component="li" tabIndex={0} sx={{
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                border: 1,
                                borderColor: 'divider',
                                px: { xs: 0.5, sm: 1.5 },
                                py: 0.5,
                            }}>
                                {column.label}
                            </Box>
                        </Tooltip>
                    ))}
                </Box>
            </Box>
            <DropdownMenu
                options={actions}
                onSelect={onAction}
                renderTrigger={(props) => (
                    <IconButton {...props} aria-label={`Actions for ${table.name}`}>
                        <MoreVertIcon />
                    </IconButton>
                )}
            />
        </Box>
    )
}
