import { Box } from 'atoms'
import { useState } from 'react'
import CreateDatabaseDialog from './CreateDatabaseDialog'
import { useDatabases } from '../../../state/useDatabases'
import DatabaseToolbar from './DatabaseToolbar'
import { CreateFab, type ViewMode } from 'molecules'
import DatabaseCard from './DatabaseCard'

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
            <CreateFab label="New database" onClick={() => setCreating(true)} />
            <CreateDatabaseDialog
                open={creating}
                onClose={() => setCreating(false)}
            />
        </Box >
    )
}
