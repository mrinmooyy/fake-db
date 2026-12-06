export const columnTypes = ['VARCHAR', 'INTEGER', 'DECIMAL', 'DATE', 'DATETIME'] as const

export type ColumnType = typeof columnTypes[number]
