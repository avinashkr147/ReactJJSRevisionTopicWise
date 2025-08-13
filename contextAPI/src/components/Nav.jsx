import React, { useContext } from 'react'
import { dataContext } from '../context/UserContext'

const Nav = () => {
    const data  = useContext(dataContext)
  return (
    <h2 
    style={{color:'red'}}
    >Age is:{data.age}</h2>
    
  )
}

export default Nav