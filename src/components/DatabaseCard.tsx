import {
    Card,
    CardActionArea,
    Box,
    Typography
} from '@mui/material'
import FolderIcon from '@mui/icons-material/Folder'
import type { Database } from '../types'

interface Props {
    database: Database
    view: 'tile' | 'list'
}

export default function DatabaseCard({ database, view }: Props) {
    const tile = view === 'tile'

    return (
        <Card variant='outlined'>
            <CardActionArea
                sx={{
                    display: 'flex',
                    flexDirection: tile ? 'column' : 'row',
                    alignItems: 'center',
                    justifyContent: tile ? 'center' : 'flex-start',
                    gap: tile ? 1 : 2,
                    p: 2,
                }}
            >
                <FolderIcon
                    color='primary'
                    sx={{ fontSize: tile ? 48 : 28 }}
                />
                <Box
                    sx={{
                        minWidth: 0,
                        textAlign: tile ? 'center' : 'left'
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'monospace',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {database.name}
                    </Typography>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                    >
                        {database.tables.length} tables
                    </Typography>
                </Box>
            </CardActionArea>
        </Card>
    )
}