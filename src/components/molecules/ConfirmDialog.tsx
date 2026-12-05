import { useId, type ReactNode } from 'react'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from 'atoms'

interface Props {
    open: boolean
    title: string
    children: ReactNode
    confirmLabel: string
    onConfirm: () => void
    onClose: () => void
}

export default function ConfirmDialog({ open, title, children, confirmLabel, onConfirm, onClose }: Props) {
    const titleId = useId()
    const descriptionId = useId()

    return (
        <Dialog open={open} onClose={onClose} aria-labelledby={titleId}
            aria-describedby={descriptionId} fullWidth maxWidth="xs">
            <DialogTitle id={titleId}>{title}</DialogTitle>
            <DialogContent id={descriptionId}>{children}</DialogContent>
            <DialogActions>
                <Button onClick={onClose} autoFocus>Cancel</Button>
                <Button onClick={onConfirm} color="error" variant="contained">
                    {confirmLabel}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
