export const maxTableColumns = 5

export const tableDialogMargin = { xs: '16px', sm: '32px' }
export const tableDialogPadding = { xs: '12px', sm: '24px' }
const columnGap = { xs: '4px', sm: '8px' }

function columnWidth(size: 'xs' | 'sm') {
    const gapCount = maxTableColumns - 1
    return `max(0px, calc((100dvw - 2 * ${tableDialogMargin[size]} - 2 * ${tableDialogPadding[size]} - ${gapCount} * ${columnGap[size]}) / ${maxTableColumns}))`
}

export const tableColumnRow = {
    display: 'grid',
    gridAutoFlow: 'column',
    gridAutoColumns: { xs: columnWidth('xs'), sm: columnWidth('sm') },
    gap: columnGap,
    listStyle: 'none',
    m: 0,
    p: 0,
} as const
