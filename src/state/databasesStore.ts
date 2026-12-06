import { legacy_createStore } from 'redux'
import type { Database } from '../types'
import { databasesReducer, type Action } from './databasesReducer'
import { readDatabaseSnapshot } from './databaseSnapshot'

const storageKey = 'fake-db:v1'

function loadDatabases(): Database[] {
    try {
        return readDatabaseSnapshot(localStorage.getItem(storageKey))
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
let applyingSnapshot = false
databasesStore.subscribe(() => {
    const { databases } = databasesStore.getState()
    if (databases === previousDatabases) return
    previousDatabases = databases
    if (applyingSnapshot) return

    try {
        localStorage.setItem(storageKey, JSON.stringify(databases))
    } catch (error) {
        console.warn('Could not save databases to localStorage.', error)
    }
})

function restoreSnapshot(databases: Database[]) {
    applyingSnapshot = true
    try {
        databasesStore.dispatch({ type: 'restoreSnapshot', databases })
    } finally {
        applyingSnapshot = false
    }
}

export function clearSavedDatabases() {
    localStorage.removeItem(storageKey)
    restoreSnapshot([])
}

if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
        if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) {
            restoreSnapshot(loadDatabases())
        }
    })
}
