import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CribbageGame from './CribbageGame.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CribbageGame />
  </StrictMode>
)
