import { FolderIcon } from 'atoms'
import { ItemCard } from 'molecules'
import type { Database } from '../../../types'

interface Props {
    database: Database
    view: 'tile' | 'list'
}

export default function DatabaseCard({ database, view }: Props) {
    return (
        <ItemCard
            icon={<FolderIcon color="primary" fontSize='inherit' />}
            title={database.name}
            description={`${database.tables.length} tables`}
            view={view}
            href={`/${encodeURIComponent(database.name)}`}
            openInNewTab
        />
    )
}
