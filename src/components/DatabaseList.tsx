import {
    Box,
    Fab,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { useState } from 'react'
import CreateDatabaseDialog from '../features/databases/components/CreateDatabaseDialog'
import { useDatabases } from '../state/DatabasesContext'
import DatabaseToolbar from '../features/databases/components/DatabaseToolbar'
import type { ViewMode } from 'molecules'
import DatabaseCard from '../features/databases/components/DatabaseCard'

export default function DatabaseList() {
    const { databases, dispatch } = useDatabases()
    const [creating, setCreating] = useState(false)
    const [view, setView] = useState<ViewMode>('tile')

    return (
        <Box
            sx={{
                p: 3
            }}
        >
            <DatabaseToolbar
                view={view}
                onViewChange={setView}
                onSort={(key) => dispatch({ type: 'sort', key })}
            />
            <Box
                sx={
                    view === 'tile' ?
                        {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                            gap: 2
                        } :
                        {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1,
                        }
                }
            >
                {databases.map((db) => (
                    <DatabaseCard
                        key={db.id}
                        database={db}
                        view={view}
                    />
                ))}
            </Box>
            <Fab
                color="primary"
                aria-label="New database"
                sx={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24
                }}
                onClick={() => setCreating(true)}
            >
                <AddIcon />
            </Fab>
            <CreateDatabaseDialog
                open={creating}
                onClose={() => setCreating(false)}
            />
        </Box >
    )
} 