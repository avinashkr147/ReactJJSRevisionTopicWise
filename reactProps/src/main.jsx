import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Car from './CarProps'

const CarName  = "Thar"

const carInfo  = {
  name : "ford",
  model : "mustang"
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    < Car  Brand = {carInfo} brand = 'Mahindra' color = 'red' car = {CarName}/>
  </StrictMode>,
)
