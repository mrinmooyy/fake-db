import type { ReactNode } from 'react'
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from 'atoms'

interface Props {
    open: boolean
    title: string
    children: ReactNode
    onSubmit: () => void
    onClose: () => void
    submitLabel?: string
    submitDisabled?: boolean
}

export default function CreateDialog({
    open,
    title,
    children,
    onSubmit,
    onClose,
    submitLabel = 'Create',
    submitDisabled = false,
}: Props) {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth='xs'>
            <form
                onSubmit={(event) => {
                    event.preventDefault()
                    onSubmit()
                }}
            >
                <DialogTitle>{title}</DialogTitle>
                <DialogContent>{children}</DialogContent>
                <DialogActions>
                    <Button type="button" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="contained" disabled={submitDisabled}>
                        {submitLabel}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}