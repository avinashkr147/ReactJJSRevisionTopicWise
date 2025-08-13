import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Time } from './Components/Time.jsx'
// import { Receipe } from './Components/Receipe.jsx'
// import { Guest } from './Components/Guest.jsx'
// import {Cup} from "./Components/Guest.jsx"
// import TeaGathering, {Cup} from "./Components/Cup.jsx"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Guest />
    <Guest />
  <TeaGathering />
  <Time />
  

  </StrictMode>,
)
