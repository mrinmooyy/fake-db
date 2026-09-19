import { useState } from 'react'

interface Options {
    onCreate: (name: string) => void
    onClose: () => void
}

export function useCreateDatabaseForm({
    onCreate,
    onClose,
}: Options) {
    const [name, setName] = useState('')

    function submit() {
        const trimmed = name.trim()
        if (!trimmed) return

        onCreate(trimmed)
        setName('')
        onClose()
    }
    return {
        name,
        setName,
        submit,
    }
}