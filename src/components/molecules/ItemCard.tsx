import type { ReactNode } from 'react'
import { Card, CardActionArea, Box, Typography } from 'atoms'

interface Props {
    icon: ReactNode
    title: string
    description: ReactNode
    view: 'tile' | 'list'
    href: string
    openInNewTab?: boolean
}

export default function ItemCard({
    icon,
    title,
    description,
    view,
    href,
    openInNewTab = false,
}: Props) {
    const tile = view === 'tile'

    return (
        <Card variant="outlined">
            <CardActionArea
                component="a"
                href={href}
                target={openInNewTab ? '_blank' : undefined}
                rel={openInNewTab ? 'noopener noreferrer' : undefined}
                sx={{
                    display: 'flex',
                    flexDirection: tile ? 'column' : 'row',
                    alignItems: 'center',
                    justifyContent: tile ? 'center' : 'flex-start',
                    gap: tile ? 1 : 2,
                    p: 2,
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        flexShrink: 0,
                        fontSize: tile ? 48 : 28,
                    }}
                >
                    {icon}
                </Box>
                <Box
                    sx={{
                        minWidth: 0,
                        maxWidth: '100%',
                        textAlign: tile ? 'center' : 'left',
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'monospace',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whitespace: 'nowrap',
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography variant='caption' color='text.secondary'>
                        {description}
                    </Typography>
                </Box>
            </CardActionArea>
        </Card>
    )
}
