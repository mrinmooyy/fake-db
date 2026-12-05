import './styles.css'
import { Box } from 'atoms'
import { layoutStyles } from './useStyles'

interface Props {
    size: string
}

function Spinner({ size }: Props) {
    return (
        <Box
            className="spinner-root"
            role="status"
            aria-label="Loading"
            sx={layoutStyles({ size })}
        >
            <span className="spinner-inner-row" aria-hidden="true">
                <span className="spinner-inner-ball">
                    <span className="spinner-inner-head" />
                </span>
                <span className="spinner-inner-ball">
                    <span className="spinner-inner-head" />
                </span>
                <span className="spinner-inner-ball">
                    <span className="spinner-inner-head" />
                </span>
            </span>
        </Box>
    )
}

export { Spinner }
