import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes.jsx'
import { SpaceTravelProvider } from './context/SpaceTravelContext.jsx'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SpaceTravelProvider>
        <AppRoutes />
      </SpaceTravelProvider>
    </BrowserRouter>
  </React.StrictMode>
)
