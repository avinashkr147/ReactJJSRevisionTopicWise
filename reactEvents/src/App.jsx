import { useState } from 'react'
import './App.css'

const divStyele = {
  backgroundColor: 'black',
  color: 'white',
  margin : 100,
  
 
};
const btn = {
  paddding :10,
  margin : 10,
}

// 1. Put the shoot function inside the Football component:

function Football() {
      const shoot = () =>{
        alert("Goal!");  
        
      }
      const event = (e) => {
       alert(e.type);

      }

      const  keyEvent = (e) => {
        alert(e.type);
        
 
       }
       const h2 = {
        backgroundColor : "green",
        color: 'red',
        padding : 20
       }

  return (
 
    <div  style={divStyele}>
        <h2  style={h2}>React  DOMEvents</h2>
     <button style={btn} onClick={shoot}>Take the shot!</button><br/>

      <button style={btn}  onClick={event}>clickHere</button><br/>
       <button style={btn}  onKeyDown={keyEvent}>Key Down</button>
    </div>
    
  )
}

export default Football
