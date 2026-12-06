export interface Database {
    id: string
    name: string
    createdAt: number
    tables: Table[]
}

export interface Table {
    id: string
    name: string
    columns: TableColumn[]
    primaryKeyId: number | null
}

export interface TableColumn {
    id: number
    label: string
    type: ColumnType
}
import type { ColumnType } from './features/tables/columnTypes'


export type TableStructure = Omit<Table, 'id'>
