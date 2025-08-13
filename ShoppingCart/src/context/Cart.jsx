import React from 'react'
import { createContext,useState } from 'react'

export const CartContext =  createContext();


 const Cart = ({children}) => {
  const [items, setItems] = useState([]); 
  return (
    <CartContext.Provider value={{items,setItems}}>
      {children}
    </CartContext.Provider>
  )

}
export default Cart;