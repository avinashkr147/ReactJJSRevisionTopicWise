import { useState } from 'react'
import './App.css'

function App() {
   const [position,setPosition] = useState({x:0,
    y:0,}
    
   )
  return (
    <>
  <div
  className='h-screen w-screen bg-black relative'
  onPointerMove={e =>
    setPosition(
      {
        x:e.clientX,
        y:e.clientY,
      }
    )
  }
  
  >

 <div style={
    {
      backgroundColor : 'red',
      height:50,
      width:50,
      borderRadius:'50%',
      left:0,
      top: 0,
      transform:`translate(${position.x}px,${position.y}px)`,

    }
  }></div>
   </div>
    </>
  )
}




function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaGathering() {
  let cups = [];
  for (let i = 1; i <= 12; i++) {
    cups.push(<Cup key={i} guest={i} />);
  }
  return cups;
}

export default App