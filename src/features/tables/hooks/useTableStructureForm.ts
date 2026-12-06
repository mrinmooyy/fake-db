import { useState } from 'react'
import { columnTypes, type ColumnType } from '../columnTypes'

const columnCounts = Array.from({ length: 5 }, (_, index) => index + 1)

export function useTableStructureForm() {
    const [columnCount, setColumnCount] = useState(columnCounts[0])
    const [columns, setColumns] = useState<{ id: number; type: ColumnType }[]>(
        () => columnCounts.map((id) => ({ id, type: 'VARCHAR' })),
    )

    function setColumnType(id: number, value: string) {
        const type = columnTypes.find((option) => option === value)
        if (type) {
            setColumns((current) => current.map((column) => column.id === id ? { ...column, type } : column))
        }
    }

    function moveColumn(id: number, to: number) {
        if (to < 0 || to >= columnCount) return

        setColumns((current) => {
            const from = current.findIndex((column) => column.id === id)
            if (from < 0 || from >= columnCount || from === to) return current

            const next = [...current]
            const [column] = next.splice(from, 1)
            next.splice(to, 0, column)
            return next
        })
    }

    return {
        columnCount,
        columnCounts,
        columns: columns.slice(0, columnCount),
        setColumnCount,
        setColumnType,
        moveColumn,
    }
}
