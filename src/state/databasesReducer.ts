import type { Database } from "../types";
import { uid } from "../lib/id";
import { sortDatabases, type SortKey } from '../lib/sortDatabases'

export type Action =
    | { type: 'create'; name: string }
    | { type: 'rename'; id: string; name: string }
    | { type: 'delete'; id: string }
    | { type: 'sort'; key: SortKey }
    | { type: 'clear' }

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
        default:
            return state
    }
}
