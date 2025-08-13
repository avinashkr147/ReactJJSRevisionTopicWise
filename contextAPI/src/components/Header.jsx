import React, { useContext } from 'react'
import { dataContext } from '../context/UserContext'

const Header = () => {
    const data  = useContext(dataContext);
  return (
    <h2
    style={{color:'green'}}
    >City is:{data.city}</h2>
  )
}

export default Header