import type { Database, Table } from "../types";
import { uid } from "../lib/id";
import { sortDatabases, type SortKey } from '../lib/sortDatabases'

export type Action =
    | { type: 'create'; name: string }
    | { type: 'rename'; id: string; name: string }
    | { type: 'delete'; id: string }
    | { type: 'sort'; key: SortKey }
    | { type: 'clear' }
    | { type: 'restoreSnapshot'; databases: Database[] }
    | { type: 'saveTable'; databaseId: string; table: Table }
    | { type: 'deleteTable'; databaseId: string; tableId: string }

export function hasDatabaseName(databases: Database[], name: string): boolean {
    const normalizedName = name.trim().toLowerCase()
    return databases.some(database => database.name.trim().toLowerCase() === normalizedName)
}

export function databasesReducer(state: Database[] | undefined, action: Action): Database[] {
    state ??= []
    switch (action.type) {
        case "create":
            if (hasDatabaseName(state, action.name)) return state
            return [
                ...state,
                { id: uid('id'), name: action.name, createdAt: Date.now(), tables: [] },
            ]
        case "rename":
            return state.map((db) =>
                db.id === action.id ? { ...db, name: action.name } : db,
            )
        case "delete":
            return state.filter((db) => db.id !== action.id);
        case 'sort':
            return sortDatabases(state, action.key)
        case 'clear':
            return state.length === 0 ? state : []
        case 'restoreSnapshot':
            return action.databases
        case 'saveTable':
            return state.map((db) => db.id === action.databaseId
                ? { ...db, tables: db.tables.some((table) => table.id === action.table.id)
                    ? db.tables.map((table) => table.id === action.table.id ? action.table : table)
                    : [...db.tables, action.table] }
                : db)
        case 'deleteTable':
            return state.map((db) => db.id === action.databaseId
                ? { ...db, tables: db.tables.filter((table) => table.id !== action.tableId) }
                : db)
        default:
            return state
    }
}
