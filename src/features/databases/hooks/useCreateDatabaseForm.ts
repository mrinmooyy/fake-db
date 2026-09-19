import { useState } from 'react'
import { useDatabases } from '../../../state/DatabasesContext'

interface Options {
    onClose: () => void
}

export function useCreateDatabaseForm({
    onClose,
}: Options) {
    const { dispatch } = useDatabases()
    const [name, setName] = useState('')

    function submit() {
        const trimmed = name.trim()
        if (!trimmed) return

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