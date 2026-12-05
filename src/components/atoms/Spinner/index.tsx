import './styles.css'
import { Box } from 'atoms'
import { 
    layoutStyles,
    themeStyles 
} from './useStyles'

interface Props {
    size: string
}

function Spinner({
    size
}: Props) {
    return (
        <Box 
            id="spinner-root"
            sx={{
                ...(layoutStyles({styles: {size}, component: 'spinner-root'})),
                 ...(themeStyles({styles: {},component: 'spinner-root'}))
                }}
        >
            
        </Box>
    )
}

export { Spinner };