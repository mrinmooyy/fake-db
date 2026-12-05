import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { databasesStore } from './databasesStore'

export function DatabasesProvider({ children }: { children: ReactNode }) {
    return (
        <Provider store={databasesStore}>
            {children}
        </Provider>
    )
}
