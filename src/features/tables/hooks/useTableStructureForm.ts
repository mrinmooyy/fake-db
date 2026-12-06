import { useState } from 'react'
import { columnTypes, type ColumnType } from '../columnTypes'

const columnCounts = Array.from({ length: 5 }, (_, index) => index + 1)

export function useTableStructureForm() {
    const [columnCount, setColumnCount] = useState(columnCounts[0])
    const [types, setTypes] = useState<ColumnType[]>(() => columnCounts.map(() => 'VARCHAR'))

    function setColumnType(index: number, value: string) {
        const type = columnTypes.find((option) => option === value)
        if (type) {
            setTypes((current) => current.map((entry, position) => position === index ? type : entry))
        }
    }

    return {
        columnCount,
        columnCounts,
        columns: types.slice(0, columnCount),
        setColumnCount,
        setColumnType,
    }
}
