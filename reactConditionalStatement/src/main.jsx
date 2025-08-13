import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Goal from './Goal.jsx'
import Ternary from './Ternary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Goal  isGoal = {true} />
   
  </StrictMode>,
)
