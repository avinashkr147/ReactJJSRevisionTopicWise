import React   from 'react'
import {useContext} from 'react'
import { CartContext } from '../context/Cart'



const ItemCard = (props) => {
  const contextData= useContext(CartContext)
  console.log(contextData);
  
  
  return (
    <div id='item-card'>
       <h3 id='item-name'>{props.name}</h3>
       <p>Price:${props.price}</p>  
       <button
       onClick={ ()=>{
        contextData.setItems([...contextData.items,{
          name :props.name,
          price : props.price,  
        }])

       }    
       }
       >Add to Cart</button>

    </div>
  )
}

export default ItemCard

