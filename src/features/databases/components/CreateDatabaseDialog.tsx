import { TextField } from 'atoms'
import { CreateDialog } from 'organisms'
import { useCreateDatabaseForm } from '../hooks/useCreateDatabaseForm'

interface Props {
    open: boolean
    onClose: () => void
}

export default function CreateDatabaseDialog({
    open,
    onClose,
}: Props) {

    const { name, setName, submit } = useCreateDatabaseForm({ onClose })

    return (
        <CreateDialog
            open={open}
            title="New Database"
            onSubmit={submit}
            onClose={onClose}
        >
            <TextField
                autoFocus
                fullWidth
                label="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                sx={{ mt: 1 }}
            />
        </CreateDialog>
    )
}