import type { Database } from '../types'

export type SortKey = 'name-asc' | 'name-desc' | 'created-asc' | 'created-desc'

export function sortDatabases(databases: Database[], key: SortKey): Database[] {
    const sorted = [...databases]

    switch (key) {
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name))
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name))
        case 'created-asc':
            return sorted.sort((a, b) => a.createdAt - b.createdAt)
        case 'created-desc':
            return sorted.sort((a, b) => b.createdAt - a.createdAt)
    }
}