import React from 'react'
import './App.css'
import ItemCard from './components/ItemCard'
import Cart from './components/Cart'

function App() {
  return (
    <div>
      <ItemCard price ={'800'} name={'Macbook Pro'} />
      <ItemCard price ={'100'} name={'Iphone 16'} />
      <ItemCard price ={'29'}  name={'Airbuds 11Pro'}/>
      <Cart />
    </div>
  )
}

export default App
