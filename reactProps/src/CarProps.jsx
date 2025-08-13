import { useState } from 'react'




function Car(props) {
  
  return (
    <>
        <h1> My car brand is {props.brand}   {props.car}  and his color is {props.color}  </h1>
         <ul>Who lives in my Garage </ul>
          <li>{props.Brand.model}</li>
        
    </>
  )
}

export default Car;
