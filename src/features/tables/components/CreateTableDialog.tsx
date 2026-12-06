import {
    Box,
    Button,
    CloseIcon,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
} from 'atoms'
import TableStructureForm from './TableStructureForm'
import { useTableStructureForm } from '../hooks/useTableStructureForm'
import { tableDialogMargin, tableDialogPadding } from '../tableColumnLayout'
import type { Table, TableStructure } from '../../../types'

interface Props {
    open: boolean
    onClose: () => void
    onSave: (structure: TableStructure) => void
    table?: Table
}

export default function CreateTableDialog({ open, onClose, onSave, table }: Props) {
    const form = useTableStructureForm(table)

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="create-table-title"
            fullWidth
            maxWidth={false}
            slotProps={{ paper: { sx: {
                mx: tableDialogMargin,
                width: { xs: `calc(100% - 2 * ${tableDialogMargin.xs})`, sm: `calc(100% - 2 * ${tableDialogMargin.sm})` },
                maxWidth: 'none',
            } } }}
        >
            <DialogTitle
                id="create-table-title"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
                {table ? 'Edit Table' : 'Create Table'}
                <IconButton aria-label="Close" onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ px: tableDialogPadding }}>
                <Box component="form" id="table-structure-form" onSubmit={(event) => {
                    event.preventDefault()
                    if (form.canSubmit) onSave(form.structure)
                }}>
                    <TableStructureForm form={form} />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button type="submit" form="table-structure-form" variant="contained" disabled={!form.canSubmit}>
                    {table ? 'Save' : 'Add'}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
