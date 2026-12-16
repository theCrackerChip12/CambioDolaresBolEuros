import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Conversor from "./componentes/Conversor";
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Conversor/>
  </StrictMode>,
)
