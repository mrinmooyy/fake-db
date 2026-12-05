import { useDispatch, useSelector } from 'react-redux'
import type { databasesStore } from './databasesStore'

const useAppSelector = useSelector.withTypes<ReturnType<typeof databasesStore.getState>>()
const useAppDispatch = useDispatch.withTypes<typeof databasesStore.dispatch>()

export function useDatabases() {
    const databases = useAppSelector(state => state.databases)
    const dispatch = useAppDispatch()
    return { databases, dispatch }
}
