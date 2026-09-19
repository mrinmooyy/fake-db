import {
    AppBar,
    Toolbar,
    Typography,
    IconButton
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'

export default function Navbar() {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={1}
        >
            <Toolbar>
                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1, fontFamily: 'monospace' }}
                >
                    fake_db
                </Typography>
                <IconButton
                    edge="end"
                    aria-label="More options"
                >
                    <MoreVertIcon />
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}