import { useState } from 'react'
import { normalizeColumnLabel } from '../columnLabel'
import { columnTypes } from '../columnTypes'
import { maxTableColumns } from '../tableColumnLayout'
import type { Table, TableColumn } from '../../../types'

const columnCounts = Array.from({ length: maxTableColumns }, (_, index) => index + 1)

function initializeColumns(saved: TableColumn[]) {
    const columns = [...saved]
    for (let id = 1; columns.length < columnCounts.length; id++) {
        if (!columns.some((column) => column.id === id)) {
            columns.push({ id, label: String(id), type: 'VARCHAR' })
        }
    }
    return columns
}

export function useTableStructureForm(table?: Table) {
    const [tableName, setTableName] = useState(table?.name ?? '')
    const [columnCount, setColumnCount] = useState(table?.columns.length || columnCounts[0])
    const [primaryKeyId, setPrimaryKeyId] = useState<number | ''>(table?.primaryKeyId ?? '')
    const [columns, setColumns] = useState(() => initializeColumns(table?.columns ?? []))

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
    const canSubmit = Boolean(tableName.trim()) && visibleColumns.every((column) => Boolean(column.label.trim()))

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
        canSubmit,
        structure: { name: tableName.trim(), columns: visibleColumns, primaryKeyId: primaryKeyId === '' ? null : primaryKeyId },
    }
}
