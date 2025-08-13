import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/Tictoe.css';
import App from './App.jsx'

import { Timer } from './Components/Timer.jsx';
import { Tictoe } from './Tictoe.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tictoe />
  </StrictMode>,
)
