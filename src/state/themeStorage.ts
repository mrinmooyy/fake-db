import type { StorageManager } from '@mui/material/styles'

export const themeModeKey = 'fake-db:theme-mode'

export const themeStorage: StorageManager = ({ key }) => ({
    get(defaultValue) {
        try {
            const value = localStorage.getItem(key)
            return value === 'light' || value === 'dark' ? value : defaultValue
        } catch {
            return defaultValue
        }
    },
    set(value) {
        try {
            // Applying the light default after a reset must keep the key removed.
            if (value === 'light' && localStorage.getItem(key) === null) return
            localStorage.setItem(key, value)
        } catch {
            // The current page can still switch themes when storage is unavailable.
        }
    },
    subscribe(handler) {
        function sync(event: StorageEvent) {
            if (event.storageArea === localStorage && (event.key === key || event.key === null)) {
                handler(localStorage.getItem(key))
            }
        }
        window.addEventListener('storage', sync)
        return () => window.removeEventListener('storage', sync)
    },
})
