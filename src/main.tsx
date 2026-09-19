import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { DatabasesProvider } from './state/DatabasesContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DatabasesProvider>
      <App />
    </DatabasesProvider>
  </StrictMode>,
)
