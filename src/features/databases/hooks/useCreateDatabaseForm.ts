import { useState } from 'react'
import { useDatabases } from '../../../state/useDatabases'
import { hasDatabaseName } from '../../../state/databasesReducer'

interface Options {
    onClose: () => void
    onDuplicate: () => void
}

export function useCreateDatabaseForm({
    onClose,
    onDuplicate,
}: Options) {
    const { databases, dispatch } = useDatabases()
    const [name, setName] = useState('')

    function submit() {
        const trimmed = name.trim()
        if (!trimmed) return

        if (hasDatabaseName(databases, trimmed)) {
            onDuplicate()
            return
        }

        dispatch({ type: 'create', name: trimmed })
        setName('')
        onClose()
    }
    return {
        name,
        setName,
        submit,
    }
}
