import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import './index.css'
import './variables.css'
import App from './App.tsx'
import DatabasePage from './pages/DatabasePage.tsx'
import { Prototype } from './pages/testing/Prototype.tsx'

import { DatabasesProvider } from './state/DatabasesContext.tsx'
import { themeModeKey, themeStorage } from './state/themeStorage'
import { BrowserRouter, Routes, Route } from 'react-router'

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: { light: true, dark: true },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      theme={theme}
      defaultMode="light"
      modeStorageKey={themeModeKey}
      colorSchemeStorageKey="fake-db:color-scheme"
      storageManager={themeStorage}
      noSsr
    >
      <DatabasesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/prototype" element={<Prototype />} />
            <Route path="/:dbName" element={<DatabasePage />} />
          </Routes>
        </BrowserRouter>
      </DatabasesProvider>
    </ThemeProvider>
  </StrictMode>,
)
