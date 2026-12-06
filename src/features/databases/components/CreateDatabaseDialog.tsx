import { useState } from 'react'
import { TextField } from 'atoms'
import { Toast } from 'molecules'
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

    const [duplicateNotice, setDuplicateNotice] = useState({ attempt: 0, open: false })

    function dismissNotice() {
        setDuplicateNotice(notice => ({ ...notice, open: false }))
    }

    function closeDialog() {
        dismissNotice()
        onClose()
    }

    const { name, setName, submit } = useCreateDatabaseForm({
        onClose: closeDialog,
        onDuplicate: () => setDuplicateNotice(notice => ({ attempt: notice.attempt + 1, open: true })),
    })

    return (
        <>
            <CreateDialog open={open} title="Create Database" onSubmit={submit} onClose={closeDialog}>
                <TextField
                    autoComplete="off"
                    autoFocus
                    fullWidth
                    label="Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    sx={{ mt: 1 }}
                />
            </CreateDialog>
            <Toast
                key={duplicateNotice.attempt}
                open={open && duplicateNotice.open}
                severity="warning"
                message="A database with that name already exists. Choose a unique name."
                onClose={dismissNotice}
            />
        </>
    )
}
