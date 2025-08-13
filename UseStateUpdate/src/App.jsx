import { useState } from 'react'

import './App.css'

function App() {
  
  const [score,setScore] =useState(0);
  
  const increment = ()=>{
   setScore( s => s + 1)  
  }

  return (
    <>
      <button onClick={()=>increment()}>+1</button>
      <button onClick={() => {
        increment()
        increment()
        increment()
      }}>+3</button>
      <h1>Score:{score}</h1>
    </>
  )
}

export default App
