import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactLife from './ReactLife'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactLife/>
  </StrictMode>,
)
