import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react'
import { databasesReducer, type Action } from './databasesReducer'
import type { Database } from '../types'

interface Value {
    databases: Database[]
    dispatch: Dispatch<Action>
}

const DatabasesContext = createContext<Value | null>(null)

export function DatabasesProvider({ children }: { children: ReactNode }) {
    const [databases, dispatch] = useReducer(databasesReducer, [])

    return (
        <DatabasesContext.Provider value={{ databases, dispatch }}>
            {children}
        </DatabasesContext.Provider>
    )
}

export function useDatabases(): Value {
    const ctx = useContext(DatabasesContext)
    if (!ctx) throw new Error('useDatabases must be used inside Database Provider');
    return ctx;
}