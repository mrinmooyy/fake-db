import { useState } from 'react'

const columnCounts = Array.from({ length: 5 }, (_, index) => index + 1)

export function useTableStructureForm() {
    const [columnCount, setColumnCount] = useState(columnCounts[0])

    return {
        columnCount,
        columnCounts,
        columns: columnCounts.slice(0, columnCount),
        setColumnCount,
    }
}
