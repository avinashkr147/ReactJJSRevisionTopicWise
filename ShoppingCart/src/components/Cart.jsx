import React from 'react'
import {useContext} from 'react'
import { CartContext } from '../context/Cart'

const Cart = () => {
  const CartContextData= useContext(CartContext)
 //console.log(CartContextData.items);
  
const total = CartContextData.items.reduce((a, b) => a + Number(b.price), 0);

    
  return (

    <div id='cart'>
        <h1>Cart</h1>
          {
            CartContextData && CartContextData.items.map((item,index) =>  <li key={index} style={{color:'lightBlue'}}>{item.name}- {item.price}</li>)
            }
          <h2>Total Amount:${total}</h2> 
      </div>
          
  )
    }    

export default Cart