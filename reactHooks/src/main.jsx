import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import CardOf from './Components/CardOf.jsx'
import First from './Components/UseEffect/First.jsx'
import Second from './Components/UseEffect/Second.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Second />
  </StrictMode>,
)
