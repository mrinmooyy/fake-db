import { AddIcon, Fab } from 'atoms'

interface Props {
    label: string
    onClick: () => void
}

export default function CreateFab({ label, onClick }: Props) {
    return (
        <Fab
            color="primary"
            aria-label={label}
            aria-haspopup="dialog"
            sx={{ position: 'fixed', bottom: 24, right: 24 }}
            onClick={onClick}
        >
            <AddIcon />
        </Fab>
    )
}
