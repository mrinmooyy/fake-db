import { useState } from 'react'
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button
} from '@mui/material'
import { useDatabases } from '../state/DatabasesContext'

interface Props {
    open: boolean
    onClose: () => void
}

export default function CreateDatabaseDialog({ open, onClose }: Props) {
    const { dispatch } = useDatabases()
    const [name, setName] = useState('')

    function submit() {
        const trimmed = name.trim();
        if (!trimmed) return;

        dispatch({ type: 'create', name: trimmed })
        setName('')
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="xs"
        >
            <DialogTitle>New database</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    fullWidth
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submit()}
                    sx={{ mt: 1 }}
                />
            </DialogContent>
            <DialogActions>
                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={submit}
                >
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    )
}