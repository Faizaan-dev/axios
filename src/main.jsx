import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ExcuserComponent from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <ExcuserComponent />
  </StrictMode>,
)
