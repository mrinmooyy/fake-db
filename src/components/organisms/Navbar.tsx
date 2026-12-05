import { useState } from 'react'
import { useColorScheme } from '@mui/material/styles'
import {
    AppBar, Box, DarkModeIcon, IconButton, LightModeIcon, MoreVertIcon, Switch, Toolbar, Typography,
} from 'atoms'
import { ConfirmDialog, DropdownMenu } from 'molecules'
import { clearPersistedData } from '../../state/databasesStore'

export default function Navbar() {
    const { mode, setMode } = useColorScheme()
    const darkMode = mode === 'dark'
    const [confirming, setConfirming] = useState(false)
    const [clearFailed, setClearFailed] = useState(false)

    function closeConfirmation() {
        setConfirming(false)
        setClearFailed(false)
    }

    function confirmClear() {
        try {
            clearPersistedData()
            setMode('light')
            closeConfirmation()
        } catch {
            setClearFailed(true)
        }
    }

    return (
        <>
            <AppBar position="static" color="default" elevation={1}>
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{ flexGrow: 1, fontFamily: 'monospace' }}
                    >
                        fake_db
                    </Typography>
                    <DropdownMenu
                        options={[
                            {
                                key: 'theme',
                                label: 'Dark mode',
                                checked: darkMode,
                                content: (
                                    <Box
                                        aria-hidden="true"
                                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', pointerEvents: 'none' }}
                                    >
                                        <LightModeIcon fontSize="small" />
                                        <Switch checked={darkMode} tabIndex={-1} />
                                        <DarkModeIcon fontSize="small" />
                                    </Box>
                                ),
                            },
                            { key: 'clear', label: 'Clear saved data' },
                        ]}
                        onSelect={(key) => {
                            if (key === 'theme') setMode(darkMode ? 'light' : 'dark')
                            else setConfirming(true)
                        }}
                        renderTrigger={(props) => (
                            <IconButton {...props} edge="end" aria-label="More options">
                                <MoreVertIcon />
                            </IconButton>
                        )}
                    />
                </Toolbar>
            </AppBar>
            <ConfirmDialog
                open={confirming}
                title="Clear saved data?"
                confirmLabel="Clear saved data"
                onConfirm={confirmClear}
                onClose={closeConfirmation}
            >
                <Typography>Delete all databases and tables saved by fake_db in this browser?</Typography>
                {clearFailed && (
                    <Typography color="error" role="alert">Could not clear saved data. Try again.</Typography>
                )}
            </ConfirmDialog>
        </>
    )
}
