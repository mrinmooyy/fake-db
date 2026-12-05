import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './variables.css'
import App from './App.tsx'
import DatabasePage from './pages/DatabasePage.tsx'
import { Prototype } from './pages/testing/Prototype.tsx'

import { DatabasesProvider } from './state/DatabasesContext.tsx'
import { BrowserRouter, Routes, Route } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DatabasesProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element ={<App/>}/>
        <Route path='/prototype' element ={<Prototype/>}/>
        <Route path='/:dbName' element={<DatabasePage />} />
      </Routes>
      </BrowserRouter>
    </DatabasesProvider>
  </StrictMode>,
)
