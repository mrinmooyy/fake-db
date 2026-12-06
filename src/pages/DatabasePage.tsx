import { useState } from 'react'
import { CreateFab } from 'molecules'
import { Navbar } from 'organisms'
import CreateTableDialog from '../features/tables/components/CreateTableDialog'

export default function DatabasePage() {
    const [creatingTable, setCreatingTable] = useState(false)

    return (
        <>
            <Navbar />
            <CreateFab label="New table" onClick={() => setCreatingTable(true)} />
            <CreateTableDialog
                open={creatingTable}
                onClose={() => setCreatingTable(false)}
            />
        </>
    )
}
