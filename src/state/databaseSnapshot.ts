import { columnTypes } from '../features/tables/columnTypes'
import type { Database, Table, TableColumn } from '../types'

function isColumn(value: unknown): value is TableColumn {
    if (!value || typeof value !== 'object') return false
    const column = value as Partial<TableColumn>
    return typeof column.id === 'number'
        && typeof column.label === 'string'
        && columnTypes.some((type) => type === column.type)
}

function readTable(value: unknown): Table {
    if (!value || typeof value !== 'object') throw new Error('Invalid table')
    const { id, name, columns, primaryKeyId } = value as Partial<Table>
    if (typeof id !== 'string' || typeof name !== 'string') throw new Error('Invalid table')
    if (columns === undefined && primaryKeyId === undefined) {
        return { id, name, columns: [], primaryKeyId: null }
    }
    if (!Array.isArray(columns) || !columns.every(isColumn)
        || new Set(columns.map((column) => column.id)).size !== columns.length
        || !(primaryKeyId === null || (typeof primaryKeyId === 'number'
            && columns.some((column) => column.id === primaryKeyId)))) {
        throw new Error('Invalid table structure')
    }
    return { id, name, columns, primaryKeyId }
}

function readDatabase(value: unknown): Database {
    if (!value || typeof value !== 'object') throw new Error('Invalid database')
    const { id, name, createdAt, tables } = value as Partial<Database>
    if (typeof id !== 'string' || typeof name !== 'string'
        || typeof createdAt !== 'number' || !Array.isArray(tables)) {
        throw new Error('Invalid database')
    }
    return { id, name, createdAt, tables: tables.map(readTable) }
}

export function readDatabaseSnapshot(snapshot: string | null): Database[] {
    try {
        const data: unknown = JSON.parse(snapshot ?? '[]')
        return Array.isArray(data) ? data.map(readDatabase) : []
    } catch {
        return []
    }
}
