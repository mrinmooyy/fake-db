import { legacy_createStore } from 'redux'
import type { Database } from '../types'
import { databasesReducer, type Action } from './databasesReducer'

const storageKey = 'fake-db:v1'

function isDatabase(value: unknown): value is Database {
    if (!value || typeof value !== 'object') return false

    const database = value as Partial<Database>
    return typeof database.id === 'string'
        && typeof database.name === 'string'
        && typeof database.createdAt === 'number'
        && Array.isArray(database.tables)
        && database.tables.every(table => table
            && typeof table.id === 'string'
            && typeof table.name === 'string')
}

function loadDatabases(): Database[] {
    try {
        const snapshot = localStorage.getItem(storageKey)
        if (snapshot === null) return []

        const data: unknown = JSON.parse(snapshot)
        return Array.isArray(data) && data.every(isDatabase) ? data : []
    } catch {
        return []
    }
}

function rootReducer(state: { databases: Database[] } | undefined, action: Action) {
    const databases = databasesReducer(state?.databases, action)
    return state && databases === state.databases ? state : { databases }
}

export const databasesStore = legacy_createStore(rootReducer, { databases: loadDatabases() })

let previousDatabases = databasesStore.getState().databases
let resetting = false
databasesStore.subscribe(() => {
    const { databases } = databasesStore.getState()
    if (databases === previousDatabases) return
    previousDatabases = databases
    if (resetting) return

    try {
        localStorage.setItem(storageKey, JSON.stringify(databases))
    } catch (error) {
        console.warn('Could not save databases to localStorage.', error)
    }
})

function resetDatabases() {
    resetting = true
    try {
        databasesStore.dispatch({ type: 'clear' })
    } finally {
        resetting = false
    }
}

export function clearSavedDatabases() {
    localStorage.removeItem(storageKey)
    resetDatabases()
}

if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
        if (event.storageArea === localStorage && event.newValue === null
            && (event.key === storageKey || event.key === null)
            && localStorage.getItem(storageKey) === null) {
            resetDatabases()
        }
    })
}
