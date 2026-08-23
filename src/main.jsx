import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ForkliftSim from './forklift/ForkliftSim.jsx'

// #/forklift renders the forklift sequence simulation, anything else the app.
const showForklift = window.location.hash === '#/forklift'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {showForklift ? <ForkliftSim /> : <App />}
  </StrictMode>,
)
