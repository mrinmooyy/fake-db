import { Alert, Snackbar } from 'atoms'

interface Props {
    open: boolean
    message: string
    severity: 'success' | 'info' | 'warning' | 'error'
    onClose: () => void
}

export default function Toast({ open, message, severity, onClose }: Props) {
    return (
        <Snackbar
            open={open}
            autoHideDuration={5000}
            onClose={(_, reason) => {
                if (reason !== 'clickaway') onClose()
            }}
        >
            <Alert severity={severity} onClose={onClose}>{message}</Alert>
        </Snackbar>
    )
}
