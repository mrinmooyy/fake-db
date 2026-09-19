export interface Database {
    id: string
    name: string
    createdAt: number
    tables: Table[]
}

export interface Table {
    id: string
    name: string
}