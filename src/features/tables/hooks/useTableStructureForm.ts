import { useState } from 'react'
import { normalizeColumnLabel } from '../columnLabel'
import { columnTypes, type ColumnType } from '../columnTypes'

const columnCounts = Array.from({ length: 5 }, (_, index) => index + 1)

export function useTableStructureForm() {
    const [tableName, setTableName] = useState('')
    const [columnCount, setColumnCount] = useState(columnCounts[0])
    const [primaryKeyId, setPrimaryKeyId] = useState<number | ''>('')
    const [columns, setColumns] = useState<{ id: number; label: string; type: ColumnType }[]>(
        () => columnCounts.map((id) => ({ id, label: String(id), type: 'VARCHAR' })),
    )

    function setColumnLabel(id: number, label: string) {
        const normalizedLabel = normalizeColumnLabel(label)
        setColumns((current) => current.map((column) => (
            column.id === id ? { ...column, label: normalizedLabel } : column
        )))
    }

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

    const visibleColumns = columns.slice(0, columnCount)

    function changeColumnCount(count: number) {
        setColumnCount(count)
        if (!columns.slice(0, count).some((column) => column.id === primaryKeyId)) {
            setPrimaryKeyId('')
        }
    }

    return {
        tableName,
        setTableName,
        columnCount,
        columnCounts,
        columns: visibleColumns,
        setColumnCount: changeColumnCount,
        primaryKeyId,
        setPrimaryKeyId,
        setColumnType,
        setColumnLabel,
        moveColumn,
    }
}
