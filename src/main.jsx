import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Stateeg from './components/stateeg.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Stateeg />
  </StrictMode>,
)
