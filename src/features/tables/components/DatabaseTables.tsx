import { useState } from 'react'
import { Box, Typography } from 'atoms'
import { ConfirmDialog, CreateFab } from 'molecules'
import type { Database, TableStructure } from '../../../types'
import { uid } from '../../../lib/id'
import { useDatabases } from '../../../state/useDatabases'
import CreateTableDialog from './CreateTableDialog'
import TableRow from './TableRow'

type DialogState = { action: 'create' } | { action: 'edit' | 'delete'; tableId: string }

export default function DatabaseTables({ database }: { database: Database }) {
    const { dispatch } = useDatabases()
    const [dialog, setDialog] = useState<DialogState | null>(null)
    const selectedTable = dialog && 'tableId' in dialog
        ? database.tables.find((table) => table.id === dialog.tableId)
        : undefined
    const close = () => setDialog(null)

    function save(structure: TableStructure) {
        dispatch({
            type: 'saveTable',
            databaseId: database.id,
            table: { ...structure, id: selectedTable?.id ?? uid('table') },
        })
        close()
    }

    return (
        <Box component="main" sx={{ p: 3, pb: 12 }}>
            <Typography component="h1" variant="h5" sx={{ overflowWrap: 'anywhere' }}>{database.name}</Typography>
            <Box component="ul" aria-label="Tables" sx={{ display: 'grid', gap: 1, listStyle: 'none', p: 0 }}>
                {database.tables.map((table) => (
                    <TableRow key={table.id} table={table} onAction={(action) => setDialog({ action, tableId: table.id })} />
                ))}
            </Box>
            <CreateFab label="New table" onClick={() => setDialog({ action: 'create' })} />
            {(dialog?.action === 'create' || (dialog?.action === 'edit' && selectedTable)) && (
                <CreateTableDialog key={selectedTable?.id ?? 'create'} open table={selectedTable} onClose={close} onSave={save} />
            )}
            {dialog?.action === 'delete' && selectedTable && (
                <ConfirmDialog open title="Delete Table" confirmLabel="Delete" onClose={close} onConfirm={() => {
                    dispatch({ type: 'deleteTable', databaseId: database.id, tableId: selectedTable.id })
                    close()
                }}>
                    Delete “{selectedTable.name}”?
                </ConfirmDialog>
            )}
        </Box>
    )
}
