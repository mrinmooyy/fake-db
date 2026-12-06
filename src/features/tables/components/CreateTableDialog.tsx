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

interface Props {
    open: boolean
    onClose: () => void
}

export default function CreateTableDialog({ open, onClose }: Props) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="create-table-title"
            fullWidth
            maxWidth="lg"
            slotProps={{ paper: { sx: { height: '85dvh' } } }}
        >
            <DialogTitle
                id="create-table-title"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
                Create a new table
                <IconButton aria-label="Close" onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers>
                <Box component="form" onSubmit={(event) => event.preventDefault()}>
                    <TableStructureForm />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button variant="contained" disabled>Add</Button>
            </DialogActions>
        </Dialog>
    )
}
