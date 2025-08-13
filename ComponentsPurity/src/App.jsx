import { useState } from 'react'
import './App.css'
import { Receipe } from './Components/Receipe'

function App() {


  return (
    <>
    <section>
      <h2>Spiced Chai Recipe</h2>
      <h3>For Two</h3>
      <Receipe drinkers={1} makeBy = "Aviiii"/>
    </section>

<section>
<h2>For a gathering</h2>
<h3>For Four</h3>
<Receipe drinkers={3}  makeBy = "Avinash"/>
</section>
  
  </>
  )
}

export default App
