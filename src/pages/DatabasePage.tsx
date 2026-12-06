import { useParams } from 'react-router'
import { Typography } from 'atoms'
import { Navbar } from 'organisms'
import DatabaseTables from '../features/tables/components/DatabaseTables'
import { useDatabases } from '../state/useDatabases'

export default function DatabasePage() {
    const { dbName } = useParams()
    const { databases } = useDatabases()
    const database = databases.find((entry) => entry.name === dbName)

    return (
        <>
            <Navbar />
            {database
                ? <DatabaseTables key={database.id} database={database} />
                : <Typography sx={{ p: 3 }}>Database not found.</Typography>}
        </>
    )
}
